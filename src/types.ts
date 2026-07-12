export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  supplierCost?: number;
  rating: number;
  reviewsCount: number;
  soldCount: number;
  stock: number;
  category: string;
  imageUrl: string;
  shippingTime: string;
  shippingPrice: number; // 0 for free shipping
  buyerProtectionDays: number;
  sellingFastLimit: number; // e.g. 15 remaining
  specifications: Record<string, string>;
  features: string[];
  sourcePlatform: 'Pinduoduo' | 'Taobao' | 'JD.com' | '1688' | 'Alibaba';
  verifiedSupplierName: string;
  supplierRating: number;
  supplierYears: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  shippingMethod: 'standard' | 'express' | 'fycargo' | 'dhl';
  paymentMethod?: 'mastercard' | 'bank' | 'paypal' | 'mobile_money' | 'other';
  paymentDetails?: {
    cardLast4?: string;
    bankAccountMasked?: string;
    paypalEmail?: string;
    momoProvider?: string;
    momoNumber?: string;
  };
}

export interface OrderConfirmation {
  orderId: string;
  details: OrderDetails;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  date: string;
}

export interface CountryConfig {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  rateToUsd: number;
  momoProviders: { value: string; label: string }[];
  placeholderPhone: string;
  placeholderName: string;
}

export const COUNTRY_CONFIGS: CountryConfig[] = [
  {
    code: 'ZM',
    name: 'Zambia',
    flag: '🇿🇲',
    currency: 'ZMW',
    currencySymbol: 'K',
    rateToUsd: 25.00,
    momoProviders: [
      { value: 'MTN Mobile Money', label: 'MTN MoMo 🇿🇲' },
      { value: 'Airtel Money', label: 'Airtel Money 🇿🇲' },
      { value: 'Zamtel Kwacha', label: 'Zamtel Kwacha 🇿🇲' }
    ],
    placeholderPhone: '+260 97 785124',
    placeholderName: 'Mwansa Kabwe'
  },
  {
    code: 'NG',
    name: 'Nigeria',
    flag: '🇳🇬',
    currency: 'NGN',
    currencySymbol: '₦',
    rateToUsd: 1520.00,
    momoProviders: [
      { value: 'MTN MoMo', label: 'MTN MoMo 🇳🇬' },
      { value: 'OPay', label: 'OPay Wallet 🇳🇬' },
      { value: 'PalmPay', label: 'PalmPay 🇳🇬' },
      { value: 'Paga', label: 'Paga 🇳🇬' }
    ],
    placeholderPhone: '+234 803 123 4567',
    placeholderName: 'Chinedu Okeke'
  },
  {
    code: 'KE',
    name: 'Kenya',
    flag: '🇰🇪',
    currency: 'KES',
    currencySymbol: 'KSh',
    rateToUsd: 131.50,
    momoProviders: [
      { value: 'M-Pesa', label: 'Safaricom M-Pesa 🇰🇪' },
      { value: 'Airtel Money', label: 'Airtel Money 🇰🇪' },
      { value: 'T-Kash', label: 'Telkom T-Kash 🇰🇪' }
    ],
    placeholderPhone: '+254 712 345678',
    placeholderName: 'Wanjiku Kamau'
  },
  {
    code: 'ZA',
    name: 'South Africa',
    flag: '🇿🇦',
    currency: 'ZAR',
    currencySymbol: 'R',
    rateToUsd: 18.25,
    momoProviders: [
      { value: 'Vodacom m-pesa', label: 'Vodacom m-pesa 🇿🇦' },
      { value: 'MTN MoMo', label: 'MTN MoMo 🇿🇦' },
      { value: 'Capitec Pay', label: 'Capitec Pay 🇿🇦' }
    ],
    placeholderPhone: '+27 82 123 4567',
    placeholderName: 'Sipho Ndlovu'
  },
  {
    code: 'GH',
    name: 'Ghana',
    flag: '🇬🇭',
    currency: 'GHS',
    currencySymbol: 'GH₵',
    rateToUsd: 14.80,
    momoProviders: [
      { value: 'MTN Mobile Money', label: 'MTN MoMo 🇬🇭' },
      { value: 'Telecel Cash', label: 'Telecel Cash 🇬🇭' },
      { value: 'AT Money', label: 'AT Money 🇬🇭' }
    ],
    placeholderPhone: '+233 24 123 4567',
    placeholderName: 'Kofi Mensah'
  },
  {
    code: 'UG',
    name: 'Uganda',
    flag: '🇺🇬',
    currency: 'UGX',
    currencySymbol: 'USh',
    rateToUsd: 3780.00,
    momoProviders: [
      { value: 'MTN MoMo', label: 'MTN MoMo 🇺🇬' },
      { value: 'Airtel Money', label: 'Airtel Money 🇺🇬' }
    ],
    placeholderPhone: '+256 772 123456',
    placeholderName: 'Florence Nakato'
  },
  {
    code: 'TZ',
    name: 'Tanzania',
    flag: '🇹🇿',
    currency: 'TZS',
    currencySymbol: 'TSh',
    rateToUsd: 2620.00,
    momoProviders: [
      { value: 'M-Pesa', label: 'Vodacom M-Pesa 🇹🇿' },
      { value: 'Tigo Pesa', label: 'Tigo Pesa 🇹🇿' },
      { value: 'Airtel Money', label: 'Airtel Money 🇹🇿' },
      { value: 'HaloPesa', label: 'Halotel HaloPesa 🇹🇿' }
    ],
    placeholderPhone: '+255 712 345 678',
    placeholderName: 'Juma Mwangi'
  },
  {
    code: 'RW',
    name: 'Rwanda',
    flag: '🇷🇼',
    currency: 'RWF',
    currencySymbol: 'FRw',
    rateToUsd: 1310.00,
    momoProviders: [
      { value: 'MTN Mobile Money', label: 'MTN MoMo 🇷🇼' },
      { value: 'Airtel Money', label: 'Airtel Money 🇷🇼' }
    ],
    placeholderPhone: '+250 788 123 456',
    placeholderName: 'Jean Paul'
  },
  {
    code: 'CM',
    name: 'Cameroon',
    flag: '🇨🇲',
    currency: 'XAF',
    currencySymbol: 'FCFA',
    rateToUsd: 605.00,
    momoProviders: [
      { value: 'Orange Money', label: 'Orange Money 🇨🇲' },
      { value: 'MTN Mobile Money', label: 'MTN MoMo 🇨🇲' }
    ],
    placeholderPhone: '+237 677 12 34 56',
    placeholderName: 'Marie Ngo'
  },
  {
    code: 'SN',
    name: 'Senegal',
    flag: '🇸🇳',
    currency: 'XOF',
    currencySymbol: 'F.CFA',
    rateToUsd: 605.00,
    momoProviders: [
      { value: 'Wave', label: 'Wave Senegal 🇸🇳' },
      { value: 'Orange Money', label: 'Orange Money 🇸🇳' },
      { value: 'Free Money', label: 'Free Money 🇸🇳' }
    ],
    placeholderPhone: '+221 77 123 45 67',
    placeholderName: 'Abdou Diop'
  },
  {
    code: 'EG',
    name: 'Egypt',
    flag: '🇪🇬',
    currency: 'EGP',
    currencySymbol: 'E£',
    rateToUsd: 48.20,
    momoProviders: [
      { value: 'Vodafone Cash', label: 'Vodafone Cash 🇪🇬' },
      { value: 'Instapay', label: 'Instapay Egypt 🇪🇬' },
      { value: 'Fawry', label: 'Fawry Pay 🇪🇬' }
    ],
    placeholderPhone: '+20 101 234 5678',
    placeholderName: 'Mohamed Ali'
  },
  {
    code: 'ET',
    name: 'Ethiopia',
    flag: '🇪🇹',
    currency: 'ETB',
    currencySymbol: 'Br',
    rateToUsd: 57.50,
    momoProviders: [
      { value: 'telebirr', label: 'Ethio Telecom telebirr 🇪🇹' },
      { value: 'CBE Birr', label: 'CBE Birr 🇪🇹' }
    ],
    placeholderPhone: '+251 911 234 567',
    placeholderName: 'Abebe Bikila'
  },
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    rateToUsd: 1.00,
    momoProviders: [
      { value: 'Apple Pay', label: 'Apple Pay 🇺🇸' },
      { value: 'Google Pay', label: 'Google Pay 🇺🇸' },
      { value: 'Venmo', label: 'Venmo 🇺🇸' }
    ],
    placeholderPhone: '+1 206 555 0199',
    placeholderName: 'Emma Watson'
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    rateToUsd: 0.78,
    momoProviders: [
      { value: 'Revolut Pay', label: 'Revolut 🇬🇧' },
      { value: 'Apple Pay', label: 'Apple Pay 🇬🇧' }
    ],
    placeholderPhone: '+44 7911 123456',
    placeholderName: 'John Smith'
  },
  {
    code: 'EU',
    name: 'Europe',
    flag: '🇪🇺',
    currency: 'EUR',
    currencySymbol: '€',
    rateToUsd: 0.92,
    momoProviders: [
      { value: 'SEPA Direct', label: 'SEPA Instant Transfer 🇪🇺' },
      { value: 'Lydia', label: 'Lydia Pay 🇪🇺' }
    ],
    placeholderPhone: '+33 6 1234 5678',
    placeholderName: 'Jean Dupont'
  },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'C$',
    rateToUsd: 1.36,
    momoProviders: [
      { value: 'Interac e-Transfer', label: 'Interac e-Transfer 🇨🇦' }
    ],
    placeholderPhone: '+1 416 555 0199',
    placeholderName: 'David Miller'
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    rateToUsd: 1.50,
    momoProviders: [
      { value: 'PayID', label: 'PayID Australia 🇦🇺' }
    ],
    placeholderPhone: '+61 412 345 678',
    placeholderName: 'Liam Neeson'
  },
  {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    rateToUsd: 83.50,
    momoProviders: [
      { value: 'UPI GPay', label: 'UPI / Google Pay 🇮🇳' },
      { value: 'UPI PhonePe', label: 'UPI / PhonePe 🇮🇳' },
      { value: 'UPI Paytm', label: 'UPI / Paytm 🇮🇳' }
    ],
    placeholderPhone: '+91 98765 43210',
    placeholderName: 'Aarav Sharma'
  },
  {
    code: 'CN',
    name: 'China',
    flag: '🇨🇳',
    currency: 'CNY',
    currencySymbol: '¥',
    rateToUsd: 7.25,
    momoProviders: [
      { value: 'Alipay', label: 'Alipay (支付宝) 🇨🇳' },
      { value: 'WeChat Pay', label: 'WeChat Pay (微信支付) 🇨🇳' }
    ],
    placeholderPhone: '+86 139 1234 5678',
    placeholderName: 'Li Wei'
  }
];

export const getSupplierCost = (product: Product): number => {
  if (product.id === 'tech-1') return 9.50;
  if (product.id === 'tech-2') return 13.50;
  if (product.id === 'tech-3') return 38.00;
  if (product.id === 'tech-4') return 18.00;
  if (product.id === 'home-1') return 15.00;
  if (product.id === 'home-2') return 4.80;
  if (product.id === 'home-3') return 7.50;
  if (product.id === 'home-4') return 6.20;
  if (product.id === 'fashion-1') return 5.50;
  if (product.id === 'fashion-2') return 4.20;
  if (product.id === 'fashion-3') return 11.50;
  if (product.id === 'fashion-4') return 3.50;
  if (product.id === 'health-1') return 11.80;
  if (product.id === 'health-2') return 7.20;
  if (product.id === 'health-3') return 5.80;
  if (product.id === 'health-4') return 8.50;
  return Number((product.price * 0.4).toFixed(2));
};
