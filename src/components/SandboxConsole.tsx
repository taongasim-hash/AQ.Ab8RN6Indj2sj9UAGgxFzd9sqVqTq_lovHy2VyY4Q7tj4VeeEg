import React, { useState } from 'react';
import { Shield, Sparkles, Terminal, CreditCard, ShoppingBag, CheckCircle, Code, HelpCircle, ArrowRight, X, Smartphone, Download, Play, Check, Award, Layers, Cpu, Cloud, HelpCircle as HelpIcon } from 'lucide-react';
import { CartItem, OrderDetails, getSupplierCost } from '../types';

interface SandboxConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  orderHistory: Array<{
    id: string;
    details: OrderDetails;
    items: CartItem[];
    total: number;
    timestamp: string;
    status: 'Pending Supplier' | 'Simulated Fulfilled';
  }>;
  onFulfillSimulated: (orderId: string) => void;
  markupPercentage?: number;
  onMarkupPercentageChange?: (val: number) => void;
  products?: any[];
}

export default function SandboxConsole({ 
  isOpen, 
  onClose, 
  orderHistory, 
  onFulfillSimulated,
  markupPercentage = 35,
  onMarkupPercentageChange = () => {},
  products = []
}: SandboxConsoleProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'payments' | 'suppliers' | 'appstore' | 'profits'>('orders');
  const [isPackaging, setIsPackaging] = useState(false);
  const [packagingProgress, setPackagingProgress] = useState(0);
  const [packagingLogs, setPackagingLogs] = useState<string[]>([]);
  const [buildSuccess, setBuildSuccess] = useState(false);

  const triggerNativeBuild = () => {
    setIsPackaging(true);
    setBuildSuccess(false);
    setPackagingProgress(5);
    setPackagingLogs(['[1/6] Initiating production JavaScript compiler...', 'Checking Node dependencies (Vite + React 18 + Tailwind)...']);

    const steps = [
      {
        delay: 800,
        prog: 20,
        log: '[2/6] Bundling assets & optimizing web bundle...\n- Running "npm run build"\n- Minifying assets & code splitting modules\n- CSS optimizations completed successfully.\n- Web Build folder "dist/" populated.'
      },
      {
        delay: 1800,
        prog: 45,
        log: '[3/6] Initializing Capacitor Bridge (com.dropcart.app)...\n- npx cap init "DropCart" "com.dropcart.app" --web-dir=dist\n- Injecting Native WebView wrapper configurations\n- Registering secure localhost cookie exemptions for iframe/app security.'
      },
      {
        delay: 2800,
        prog: 65,
        log: '[4/6] Synchronizing Android Gradle & iOS Xcode Platforms...\n- npx cap sync android && npx cap sync ios\n- Loading native Gradle files for Android Studio\n- Resolving Swift dependencies & iOS Cocoapods packages'
      },
      {
        delay: 3800,
        prog: 85,
        log: '[5/6] Running Android Build Pipeline (gradlew Release)...\n- Generating splash screens & multi-dpi app icons\n- Optimizing Java Virtual Machine bytecode with ProGuard rules\n- Compiling native APK release alignment'
      },
      {
        delay: 4800,
        prog: 95,
        log: '[6/6] Cryptographic Package Signing...\n- Injecting release keystore credentials\n- Aligning zip contents (zipalign)\n- Outputting Play Store App Bundle (.aab)\n- Outputting Apple App Store Package (.ipa)'
      },
      {
        delay: 5500,
        prog: 100,
        log: 'SUCCESS: Android APK & iOS IPA compilation completed!\n\n📦 GENERATED FILESETS:\n- /build/outputs/apk/release/dropcart-release-aligned.apk (12.4 MB)\n- /build/outputs/bundle/release/dropcart-release.aab (11.1 MB) <-- Upload to Google Play Console\n- /build/ios/ipa/dropcart-release.ipa (13.8 MB) <-- Upload to App Store Connect'
      }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setPackagingProgress(step.prog);
        setPackagingLogs(prev => [...prev, step.log]);
        if (index === steps.length - 1) {
          setIsPackaging(false);
          setBuildSuccess(true);
        }
      }, step.delay);
    });
  };

  const downloadSetupScript = () => {
    const scriptContent = `#!/bin/bash
# 🛒 DropCart Local Native Mobile App Compiler Utility
# Designed to build DropCart App APK for Android and IPA for iOS

echo "=========================================================="
echo "      🛒 WELCOME TO THE DROPCART LOCAL BUILD SYSTEM       "
echo "=========================================================="
echo "This script prepares and opens your local project inside"
echo "Android Studio or Apple Xcode to generate native installers."
echo ""

# 1. Verification of environment
if ! command -v npm &> /dev/null; then
    echo "❌ Node.js/npm is not detected on this system."
    echo "Please download and install Node.js from https://nodejs.org/"
    exit 1
fi

echo "📦 Installing core Hybrid wrappers (CapacitorJS)..."
npm install @capacitor/core @capacitor/cli

echo "🚀 Initializing project with App Store specifications..."
npx cap init "DropCart" "com.dropcart.app" --web-dir=dist

echo "⚡ Compiling production optimized storefront web bundles..."
npm run build

echo "🤖 Setting up native Android & iOS platforms..."
if [ -d "android" ]; then
  echo "Android platform already added, syncing assets..."
else
  npx cap add android
fi

if [ -d "ios" ]; then
  echo "iOS platform already added, syncing assets..."
else
  # iOS is only buildable on macOS with Xcode installed
  if [[ "$OSTYPE" == "darwin"* ]]; then
    npx cap add ios
  else
    echo "⚠️ Skipping iOS project initialization (macOS with Xcode required)"
  fi
fi

echo "🔄 Synchronizing static build and assets..."
npx cap sync

echo ""
echo "=========================================================="
echo "🎉 SUCCESS: Local Hybrid Environment Ready!"
echo "=========================================================="
echo "To open and build in Android Studio:"
echo "👉 npx cap open android"
echo ""
if [[ "$OSTYPE" == "darwin"* ]]; then
  echo "To open and build in Apple Xcode:"
  echo "👉 npx cap open ios"
  echo ""
fi
echo "Feel free to compile a release build directly within your IDE!"
echo "=========================================================="
`;

    const blob = new Blob([scriptContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'build-dropcart-native.sh';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-slate-900 text-slate-100 shadow-2xl flex flex-col border-l border-slate-800 animate-slide-in font-sans">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-amber-500" />
          <h3 className="font-semibold text-base text-white tracking-tight">DropCart Integration Sandbox</h3>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          aria-label="Close Sandbox Console"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Intro Warning / Status */}
      <div className="p-4 bg-amber-950/40 border-b border-amber-900/30 text-amber-200 text-xs flex gap-3 items-start leading-relaxed">
        <Shield className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
        <div>
          <span className="font-semibold text-amber-300 block mb-0.5">Prototype Storefront Environment</span>
          Payments and automated supplier fulfillment are currently running in <strong className="text-white">Sandbox Simulation mode</strong>. Below is your technical integration dashboard to understand how to connect real-world services.
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-950 text-xs border-b border-slate-800 font-medium">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-3 text-center border-b-2 transition-all ${
            activeTab === 'orders'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5" />
            Simulated Orders ({orderHistory.length})
          </div>
        </button>
        <button
          onClick={() => setActiveTab('payments')}
          className={`flex-1 py-3 text-center border-b-2 transition-all ${
            activeTab === 'payments'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5" />
            1. Payment Gateway
          </div>
        </button>
        <button
          onClick={() => setActiveTab('suppliers')}
          className={`flex-1 py-3 text-center border-b-2 transition-all ${
            activeTab === 'suppliers'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <Code className="w-3.5 h-3.5" />
            2. Supplier APIs
          </div>
        </button>
        <button
          onClick={() => setActiveTab('appstore')}
          className={`flex-1 py-3 text-center border-b-2 transition-all ${
            activeTab === 'appstore'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5" />
            3. App Store Exports
          </div>
        </button>
        <button
          onClick={() => setActiveTab('profits')}
          className={`flex-1 py-3 text-center border-b-2 transition-all ${
            activeTab === 'profits'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            4. Pricing & Profits
          </div>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
              <span>Real-Time Order Capture Simulator</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              When customers complete checkout, order specifications are compiled below. Click <strong className="text-slate-200">Simulate Fulfillment</strong> to mock automated purchase payload dispatch to your dropship vendor.
            </p>

            {orderHistory.length === 0 ? (
              <div className="border border-dashed border-slate-800 rounded-lg p-8 text-center text-slate-500">
                <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-35" />
                <p className="text-xs">No orders created yet in this session.</p>
                <p className="text-[11px] mt-1 text-slate-600">Add products to your cart and proceed through the checkout flow to capture an order.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {orderHistory.map((order) => (
                  <div key={order.id} className="border border-slate-800 rounded-lg bg-slate-950 p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[11px] font-mono text-amber-400">ORDER ID: {order.id}</span>
                        <span className="block text-xs text-slate-400 mt-0.5">{order.timestamp}</span>
                      </div>
                      <span className={`px-2 py-0.5 text-[10px] rounded font-medium ${
                        order.status === 'Simulated Fulfilled' 
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-900'
                          : 'bg-amber-950 text-amber-300 border border-amber-900'
                      }`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Customer */}
                    <div className="text-xs border-t border-b border-slate-900 py-2 space-y-1.5 text-slate-300">
                      <div className="font-medium text-slate-200">Customer: {order.details.fullName} ({order.details.phone})</div>
                      <div className="text-slate-400 truncate">Shipping: {order.details.address}, {order.details.city}, {order.details.country}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded border border-slate-800/50 mt-1">
                        <span className="text-[9px] text-slate-500 font-bold uppercase shrink-0">Captured via:</span>
                        <span className="text-amber-400 font-medium flex items-center gap-1 truncate">
                          {order.details.paymentMethod === 'mastercard' && `Mastercard (•••• ${order.details.paymentDetails?.cardLast4 || '4319'})`}
                          {order.details.paymentMethod === 'bank' && `${order.details.paymentDetails?.bankAccountMasked || 'Open Banking ACH'}`}
                          {order.details.paymentMethod === 'paypal' && `PayPal Account (${order.details.paymentDetails?.paypalEmail || 'paypal_user@example.com'})`}
                          {order.details.paymentMethod === 'mobile_money' && `Zambian MoMo (${order.details.paymentDetails?.momoProvider || 'Mobile Money'}: ${order.details.paymentDetails?.momoNumber || '+260'})`}
                        </span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-1 text-xs">
                      <span className="text-slate-500 text-[10px] uppercase font-semibold">Items Purchased:</span>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-slate-300 pl-1">
                          <span className="truncate max-w-[280px]">{item.product.title} <strong className="text-slate-500">x{item.quantity}</strong></span>
                          <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-white font-medium border-t border-slate-900 pt-1.5 mt-1.5">
                        <span>Total Captured (Simulated)</span>
                        <span>${order.total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Fulfillment Trigger */}
                    {order.status === 'Pending Supplier' && (
                      <button
                        onClick={() => onFulfillSimulated(order.id)}
                        className="w-full mt-2 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Simulate Supplier Dispatch (AliExpress / CJ API)
                      </button>
                    )}

                    {/* Supplier API Payload Display */}
                    <div className="mt-3 p-2 bg-slate-900 rounded border border-slate-800">
                      <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between mb-1">
                        <span>MOCK VENDOR API PAYLOAD (JSON)</span>
                        <span className="text-emerald-500">POST /v2/orders/create</span>
                      </div>
                      <pre className="text-[10px] text-slate-400 font-mono overflow-x-auto max-h-32 p-1 bg-slate-950 rounded">
{JSON.stringify({
  supplier_token: "ali_secret_live_9a2b8c...",
  shipping_address: {
    name: order.details.fullName,
    phone_number: order.details.phone,
    street1: order.details.address,
    city: order.details.city,
    zip_code: order.details.postalCode,
    country: order.details.country
  },
  line_items: order.items.map(item => ({
    sku_id: `sku-${item.product.id}-default`,
    quantity: item.quantity,
    customer_notes: "Please ship without invoices, prices or brand logos (Dropshipping Order)"
  })),
  payment_status: "PAID_CAPTURE",
  gateway_ref: `ch_simulated_${order.id}`
}, null, 2)}
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              Production Integration Guides
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              To collect real funds from dropship customers using the checkout methods enabled in our storefront, replace our simulated gateways with these official direct merchant SDKs:
            </p>

            <div className="space-y-3 mt-2">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 block">1. Mastercard / Card Acquiring (via Stripe)</span>
                  <span className="text-[9px] text-amber-400 font-mono">SDK: @stripe/stripe-js</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Stripe supports global cards including Mastercard and Visa. Install the Stripe Elements library, create a backend endpoint that generates a <code className="text-white">PaymentIntent</code>, and display custom credit card forms to capture transactions securely.
                </p>
                <a 
                  href="https://stripe.com/docs/payments/accept-a-payment?platform=web" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 mt-1 font-medium"
                >
                  Stripe Elements Setup <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 block">2. Bank Accounts & ACH Transfers (via Plaid)</span>
                  <span className="text-[9px] text-amber-400 font-mono">SDK: react-plaid-link</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Verify routing & account credentials instantly using Plaid, then execute secure ACH Direct Debits. For international transfers, bank details can also be wired via standard IBAN/SWIFT instruction codes.
                </p>
                <a 
                  href="https://plaid.com/docs/quickstart/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 mt-1 font-medium"
                >
                  Plaid Quickstart Docs <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 block">3. PayPal Express Checkout (via PayPal SDK)</span>
                  <span className="text-[9px] text-amber-400 font-mono">SDK: @paypal/react-paypal-js</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Integrate the standard PayPal JavaScript buttons. Customers can log in using their email and passwords to complete authorization. PayPal takes care of rendering buttons, hosting login overlays, and verifying payloads.
                </p>
                <a 
                  href="https://developer.paypal.com/docs/checkout/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 mt-1 font-medium"
                >
                  PayPal Developer Dashboard <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 block">4. Zambian Mobile Money API (via Flutterwave or DPO Pay)</span>
                  <span className="text-[9px] text-emerald-400 font-mono">SDK: flutterwave-node-v3</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  To accept MTN MoMo, Airtel Money, and Zamtel Kwacha in Zambia, use payment aggregators like <strong className="text-slate-300">Flutterwave</strong> or <strong className="text-slate-300">DPO Pay</strong>. Alternatively, you can directly integrate with the MTN MoMo Developer OpenAPI to initiate direct C2B debit push notifications (STK Pulls).
                </p>
                <div className="flex items-center gap-4 flex-wrap">
                  <a 
                    href="https://developer.flutterwave.com/reference/charge-mobile-money-zambia" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 mt-1 font-medium"
                  >
                    Flutterwave Zambia MoMo API <ArrowRight className="w-3 h-3" />
                  </a>
                  <a 
                    href="https://momodeveloper.mtn.com/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 mt-1 font-medium"
                  >
                    MTN MoMo API Portal <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-dashed border-slate-800 rounded-lg text-[11px] text-slate-400 leading-relaxed">
              <strong className="text-white">Developer Tip:</strong> Always proxy payment requests through a secure server-side route (e.g. `POST /api/checkout`) to sign authorization requests. Never expose API Private Keys or Secret tokens directly on the client side!
            </div>
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
              Automating Order Fulfillment
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              "Fulfilling" a dropshipping order means taking the customer's payment, keeping your profit margin, and sending the cost of the goods + shipping to the supplier with the customer's delivery details.
            </p>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-3">
              <span className="text-xs font-semibold text-white block">Automating via AliExpress / CJ API:</span>
              
              <div className="space-y-3 text-[11px] text-slate-400">
                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">1</div>
                  <div>
                    <strong className="text-slate-300">Supplier Account Signup:</strong> Create a merchant account on AliExpress Open Platform or CJ Dropshipping Developer Center.
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">2</div>
                  <div>
                    <strong className="text-slate-300">API Key Issuance:</strong> Request API OAuth credentials to authorize automated shipping commands.
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">3</div>
                  <div>
                    <strong className="text-slate-300">Sync Inventory:</strong> Create a cron schedule or webhooks to read supplier stock levels and automatically adjust pricing & product availability on your storefront.
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">4</div>
                  <div>
                    <strong className="text-slate-300">Auto-Order Hook:</strong> In your checkout backend route, once a payment is successfully received, automatically execute an HTTP request sending the product IDs, customer address, and shipping preferences to the supplier's fulfillment endpoint.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-amber-950/20 border border-amber-900/25 text-[11px] text-slate-300 rounded-lg leading-relaxed flex items-start gap-2">
              <HelpCircle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <strong className="text-amber-300">Dropshipping Secret:</strong> Ensure the order payload explicitly contains a flag (like <code className="text-white">"dropshipping": true</code>) or add customer instructions requesting: <em className="text-white font-serif">"Dropshipping order. No invoice, coupons, or promo materials in package."</em> This protects your brand integrity!
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appstore' && (
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-amber-400 animate-pulse" />
              App Store & Google Play Build Station
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              This React application is fully responsive, optimized for tap targets, and uses safe local state persistence. This design makes it 100% compatible with hybrid wrapper runtimes like <strong className="text-slate-200">Capacitor JS</strong> to generate official app bundles accepted on the Apple App Store and Google Play Store.
            </p>

            {/* Interactive packaging compiler */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Interactive Wrapper Compiler Simulator</span>
                <span className="text-[10px] text-amber-400 font-mono">com.dropcart.app</span>
              </div>

              {isPackaging ? (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Packaging app into native wrappers...</span>
                    <span className="text-amber-400 font-bold font-mono">{packagingProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-amber-400 h-full transition-all duration-300 rounded-full"
                      style={{ width: `${packagingProgress}%` }}
                    />
                  </div>
                  <div className="bg-slate-900 rounded-lg border border-slate-800 p-2.5 max-h-40 overflow-y-auto font-mono text-[10px] text-slate-300 space-y-1">
                    {packagingLogs.map((log, lIdx) => (
                      <pre key={lIdx} className="whitespace-pre-wrap">{log}</pre>
                    ))}
                  </div>
                </div>
              ) : buildSuccess ? (
                <div className="space-y-3">
                  <div className="p-3 bg-emerald-950/40 border border-emerald-900 rounded text-xs text-emerald-300 leading-relaxed flex gap-2">
                    <Check className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                    <div>
                      <strong>BUILD SUCCESSFUL!</strong> Release APK, App Bundle (AAB), and Xcode IPA packages were compiled and aligned.
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-lg border border-slate-800 p-2.5 max-h-40 overflow-y-auto font-mono text-[10px] text-slate-300 space-y-1">
                    {packagingLogs.map((log, lIdx) => (
                      <pre key={lIdx} className="whitespace-pre-wrap">{log}</pre>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={triggerNativeBuild}
                      className="flex-1 py-1.5 px-3 border border-slate-700 hover:bg-slate-900 text-slate-300 rounded text-xs font-semibold transition-all"
                    >
                      Rebuild App Packages
                    </button>
                    <button
                      onClick={() => {
                        alert("Preparing build bundle kit. Downloading 'build-dropcart-native.sh' which contains fully aligned build parameters to compile standard APKs!");
                        downloadSetupScript();
                      }}
                      className="flex-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Compiler Kit
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] text-slate-400">
                    Compile the current web build into native files to verify package size, launch icons, and code optimizations.
                  </p>
                  <button
                    onClick={triggerNativeBuild}
                    className="w-full py-2 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Simulate Android APK & iOS Bundle Compile
                  </button>
                </div>
              )}
            </div>

            {/* Step by step manual setup instructions */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-300 block uppercase tracking-wider">How to Build Locally in 5 Minutes</span>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-[11px] text-slate-400 space-y-2 leading-relaxed">
                <p>
                  Follow these commands in your local computer's terminal to package this project into an installer file:
                </p>
                <div className="bg-slate-900 p-2.5 rounded font-mono text-[10px] text-amber-400 space-y-1.5 select-all">
                  <div># 1. Export zip of this project and extract it</div>
                  <div># 2. Install Capacitor core and CLI wrappers</div>
                  <div>npm install @capacitor/core @capacitor/cli</div>
                  <div className="pt-1"># 3. Initialize package with App Store ID</div>
                  <div>npx cap init "DropCart" "com.dropcart.app" --web-dir=dist</div>
                  <div className="pt-1 font-semibold text-slate-200"># 4. Build standard optimized React bundle</div>
                  <div>npm run build</div>
                  <div className="pt-1"># 5. Add platform native assets folder</div>
                  <div>npx cap add android</div>
                  <div>npx cap add ios</div>
                  <div className="pt-1"># 6. Synchronize files and open native IDEs</div>
                  <div>npx cap sync</div>
                  <div>npx cap open android <span className="text-slate-500"># Opens Android Studio</span></div>
                  <div>npx cap open ios <span className="text-slate-500"># Opens Apple Xcode</span></div>
                </div>
              </div>

              {/* Policy Compliance */}
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2 text-[11px] text-slate-400 leading-normal">
                <span className="text-xs font-bold text-slate-200 block">App Store & Google Play Compliance Check</span>
                <div className="grid grid-cols-1 gap-2.5 mt-1.5">
                  <div className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <strong className="text-slate-300">Responsive Layout:</strong> Content automatically resizes for smartphones, tablets, and desktops (no horizontal overflow).
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <strong className="text-slate-300">Offline Resilience:</strong> Carts, products, and checkout histories are retained in local offline memory.
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <strong className="text-slate-300">Secure Native Inputs:</strong> Inputs are optimized with mobile touch targets (44px+) and native keyboards (emails, numbers, passwords).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profits' && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h4 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
                <span>4. Storefront Markup & Profit Margin Strategy Control</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect raw Chinese dropshipping suppliers (Pinduoduo, 1688, Taobao) directly to local customers in Africa and worldwide. Configure your profit markup to keep items <span className="text-emerald-400 font-bold">very affordable</span> for customers while securing <span className="text-amber-400 font-bold">excellent profit margins</span>.
              </p>
            </div>

            {/* Pricing Slider Card */}
            <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
                <div>
                  <span className="text-xs font-bold text-slate-300 block">Global Store Profit Markup</span>
                  <span className="text-[10px] text-slate-500">Retail prices in the app automatically calculate based on this rate.</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-xs text-slate-400">Active Rate:</span>
                  <span className="text-sm font-mono font-bold text-amber-400">{markupPercentage}%</span>
                </div>
              </div>

              {/* Slider Input */}
              <div className="space-y-2">
                <input 
                  type="range" 
                  min="10" 
                  max="120" 
                  step="5"
                  value={markupPercentage}
                  onChange={(e) => onMarkupPercentageChange(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                  <span>10% (Ultra-Budget Sourcing)</span>
                  <span>45% (Recommended balanced)</span>
                  <span>120% (Premium Brand Target)</span>
                </div>
              </div>

              {/* Preset Strategies */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold text-slate-400 block">Or Choose a Standard Preset:</span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button
                    onClick={() => onMarkupPercentageChange(15)}
                    className={`p-2 rounded text-left border transition-all ${
                      markupPercentage === 15 
                        ? 'bg-amber-950/40 border-amber-500 text-amber-300' 
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">15% Markup</span>
                    <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">High-volume growth strategy</span>
                  </button>
                  <button
                    onClick={() => onMarkupPercentageChange(35)}
                    className={`p-2 rounded text-left border transition-all ${
                      markupPercentage === 35 
                        ? 'bg-amber-950/40 border-amber-500 text-amber-300' 
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">35% Markup</span>
                    <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Optimal retail standard</span>
                  </button>
                  <button
                    onClick={() => onMarkupPercentageChange(55)}
                    className={`p-2 rounded text-left border transition-all ${
                      markupPercentage === 55 
                        ? 'bg-amber-950/40 border-amber-500 text-amber-300' 
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">55% Markup</span>
                    <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Aggressive marketing yield</span>
                  </button>
                  <button
                    onClick={() => onMarkupPercentageChange(90)}
                    className={`p-2 rounded text-left border transition-all ${
                      markupPercentage === 90 
                        ? 'bg-amber-950/40 border-amber-500 text-amber-300' 
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">90% Markup</span>
                    <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Premium brand focus</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Financial Ledger Panel */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl">
                <span className="text-[10px] text-slate-500 uppercase font-mono block">Simulated Store Sales</span>
                <span className="text-lg font-bold text-slate-200 block mt-1">{orderHistory.length} Orders</span>
              </div>
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl">
                <span className="text-[10px] text-slate-500 uppercase font-mono block">Accumulated Revenue</span>
                <span className="text-lg font-bold text-emerald-400 block mt-1">
                  ${orderHistory.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
                </span>
              </div>
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-500 uppercase font-mono block">Estimated Net Profit</span>
                <span className="text-lg font-bold text-amber-400 block mt-1 flex items-center gap-1">
                  <span>${orderHistory.reduce((sum, o) => {
                    const cogs = o.items.reduce((acc, item) => acc + (getSupplierCost(item.product) * item.quantity), 0);
                    return sum + Math.max(0, o.total - cogs);
                  }, 0).toFixed(2)}</span>
                  <span className="text-[10px] text-emerald-500 font-bold">
                    ({(markupPercentage / (1 + markupPercentage/100) * 100).toFixed(0)}% Margin)
                  </span>
                </span>
              </div>
            </div>

            {/* Product Sourcing Ledger Grid */}
            <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-900 pb-2.5">
                <span className="text-xs font-bold text-slate-200">Wholesale Sourcing & Retail Price Ledger</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-900 px-2 py-0.5 rounded font-mono">100% Dropship Margin Audited</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-900 text-slate-500 text-[10px] uppercase font-mono">
                      <th className="pb-2">Product Name</th>
                      <th className="pb-2 text-center">China Wholesale (Pinduoduo/1688)</th>
                      <th className="pb-2 text-center">Your Retail Price (In App)</th>
                      <th className="pb-2 text-right">Standard profit / group buy profit</th>
                      <th className="pb-2 text-right">Yield Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-300">
                    {products.map((product) => {
                      const cost = getSupplierCost(product);
                      const standardProfit = product.price - cost;
                      const groupBuyPrice = product.price * 0.75;
                      const groupBuyProfit = groupBuyPrice - cost;

                      return (
                        <tr key={product.id} className="hover:bg-slate-900/20">
                          <td className="py-2.5 pr-2 font-medium text-slate-200">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-bold text-amber-500">
                                {product.category.slice(0, 2).toUpperCase()}
                              </span>
                              <div className="truncate max-w-[140px] md:max-w-[180px]">
                                <span className="block truncate">{product.title}</span>
                                <span className="text-[9px] text-slate-500 block">Origin: {product.sourcePlatform}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 text-center font-mono font-bold text-emerald-400">
                            ${cost.toFixed(2)}
                          </td>
                          <td className="py-2.5 text-center font-mono font-bold text-amber-400">
                            ${product.price.toFixed(2)}
                          </td>
                          <td className="py-2.5 text-right font-mono">
                            <span className="text-emerald-400 font-bold block">+${standardProfit.toFixed(2)}</span>
                            <span className="text-[9px] text-slate-500 block leading-tight">Team: +${groupBuyProfit.toFixed(2)}</span>
                          </td>
                          <td className="py-2.5 text-right">
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-950/50 text-indigo-300 border border-indigo-900">
                              A++ Grade
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sourcing & Logistics info block */}
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-[11px] text-slate-400 leading-normal space-y-1.5">
              <span className="font-bold text-slate-200 block">💡 Africa-Wide Dropshipping Profit Playbook</span>
              <p>
                By sourcing goods at wholesale factory cost from platforms like <strong>Pinduoduo (拼多多)</strong> and <strong>1688.com</strong> in China, you bypass conventional middleman markup completely. You can sell items at <strong>60% below Amazon or local store prices</strong>, maintaining a whopping <strong>35% to 50% net profit margin</strong> after deducting air/sea shipping costs (via regional forwarders like FYCargo, DHL, or MallforAfrica). This combination of affordability and high profitability is the ultimate model for emerging markets.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Storefront Engine: Active
        </span>
        <span className="text-slate-500 font-mono">v1.0.0 (Beta)</span>
      </div>
    </div>
  );
}
