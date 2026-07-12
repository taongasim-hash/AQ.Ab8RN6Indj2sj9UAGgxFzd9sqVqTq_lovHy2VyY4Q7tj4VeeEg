import crypto from 'crypto';

export interface AliExpressAddress {
  contactPerson: string;
  phoneNumber: string;
  address: string;
  city: string;
  province: string;
  zip: string;
  country: string; // ISO 2-letter country code
}

export interface AliExpressOrderItem {
  productId: string;
  skuAttr?: string;
  quantity: number;
}

export interface PlaceOrderParams {
  outOrderId: string;
  address: AliExpressAddress;
  items: AliExpressOrderItem[];
}

export interface AliExpressAPIResult {
  success: boolean;
  orderIds?: string[];
  errorMessage?: string;
  isSimulated: boolean;
  requestPayload?: any;
  requestHeaders?: any;
  rawResponse?: any;
  signatureBase?: string;
  apiEndpointUsed?: string;
}

/**
 * Computes Taobao Open Platform (TOP) signature:
 * MD5(AppSecret + param1keyparam1value... + AppSecret) in uppercase hex.
 */
export function computeTopSignature(params: Record<string, string>, appSecret: string): { signature: string; baseString: string } {
  const sortedKeys = Object.keys(params).sort();
  let baseString = appSecret;
  for (const key of sortedKeys) {
    baseString += key + params[key];
  }
  baseString += appSecret;
  
  const signature = crypto
    .createHash('md5')
    .update(baseString, 'utf-8')
    .digest('hex')
    .toUpperCase();
    
  return { signature, baseString };
}

/**
 * Sends a real AliExpress API order creation request if keys are configured,
 * otherwise returns a realistic simulation payload with execution logs.
 */
export async function createAliExpressOrder(params: PlaceOrderParams): Promise<AliExpressAPIResult> {
  const appKey = process.env.ALIEXPRESS_APP_KEY;
  const appSecret = process.env.ALIEXPRESS_APP_SECRET;
  const accessToken = process.env.ALIEXPRESS_ACCESS_TOKEN;
  const trackingCode = process.env.ALIEXPRESS_TRACKING_CODE || 'DROPCART_DS';

  const isConfigured = appKey && appSecret && accessToken && 
                        appKey !== 'MY_ALIEXPRESS_APP_KEY' && 
                        appSecret !== 'MY_ALIEXPRESS_APP_SECRET';

  // Construct standard aliexpress.ds.order.create TOP request body
  const apiMethod = 'aliexpress.ds.order.create';
  const timestamp = new Date().toISOString()
    .replace(/T/, ' ')
    .replace(/\..+/, ''); // YYYY-MM-DD HH:MM:SS format
  
  // Format order parameters for dropshipping schema
  const placeOrderRequest = {
    out_order_id: params.outOrderId,
    logistics_address: {
      contact_person: params.address.contactPerson,
      phone_number: params.address.phoneNumber,
      address: params.address.address,
      city: params.address.city,
      province: params.address.province || params.address.city,
      zip: params.address.zip,
      country: params.address.country,
    },
    product_items: params.items.map(item => ({
      product_id: item.productId,
      sku_attr: item.skuAttr || 'default',
      count: item.quantity,
      comments: `Dropshipping Order. Store: DropCart. Tracking Code: ${trackingCode}. Do not include invoices, brand logos or promotional cards.`,
    })),
  };

  const sysParams: Record<string, string> = {
    method: apiMethod,
    app_key: appKey || 'DEMO_APP_KEY',
    timestamp: timestamp,
    format: 'json',
    v: '2.0',
    sign_method: 'md5',
    session: accessToken || 'DEMO_ACCESS_TOKEN',
    param_place_order_request4_open_api_d_t_o: JSON.stringify(placeOrderRequest),
  };

  // Compute signature (handles fallback credentials elegantly too)
  const secretKey = appSecret || 'DEMO_APP_SECRET';
  const { signature, baseString } = computeTopSignature(sysParams, secretKey);
  sysParams.sign = signature;

  const endpoint = 'https://api.taobao.com/router/rest';

  if (!isConfigured) {
    // High-fidelity sandbox response
    // Generates realistic AliExpress order numbers (16-digit sequence starting with 81 or 82)
    const simulatedAliOrderId = '81' + Math.floor(10000000000000 + Math.random() * 90000000000000).toString();
    
    return {
      success: true,
      orderIds: [simulatedAliOrderId],
      isSimulated: true,
      apiEndpointUsed: endpoint,
      signatureBase: baseString,
      requestPayload: sysParams,
      rawResponse: {
        aliexpress_ds_order_create_response: {
          result: {
            order_list: [simulatedAliOrderId],
            is_success: true,
            error_code: null,
            error_message: null
          },
          request_id: 'req_' + Math.random().toString(36).substring(2, 11)
        }
      }
    };
  }

  // --- REAL LIVE API INTEGRATION ---
  try {
    const urlParams = new URLSearchParams();
    for (const [key, val] of Object.entries(sysParams)) {
      urlParams.append(key, val);
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
      },
      body: urlParams.toString(),
    });

    if (!response.ok) {
      return {
        success: false,
        isSimulated: false,
        errorMessage: `HTTP Error: ${response.status} ${response.statusText}`,
        rawResponse: await response.text(),
        requestPayload: sysParams,
        apiEndpointUsed: endpoint
      };
    }

    const data = await response.json();
    
    // Parse Alibaba TOP response structure
    const dsResponse = data.aliexpress_ds_order_create_response;
    if (dsResponse && dsResponse.result && dsResponse.result.is_success) {
      return {
        success: true,
        orderIds: dsResponse.result.order_list || [],
        isSimulated: false,
        apiEndpointUsed: endpoint,
        requestPayload: sysParams,
        rawResponse: data
      };
    } else {
      const errorMsg = dsResponse?.result?.error_message || 
                       data.error_response?.msg || 
                       'Unknown AliExpress error code returned';
      return {
        success: false,
        isSimulated: false,
        errorMessage: errorMsg,
        rawResponse: data,
        requestPayload: sysParams,
        apiEndpointUsed: endpoint
      };
    }
  } catch (err: any) {
    return {
      success: false,
      isSimulated: false,
      errorMessage: err.message || 'Network connectivity error when reaching AliExpress servers',
      apiEndpointUsed: endpoint,
      requestPayload: sysParams
    };
  }
}
