import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  ShoppingCart, 
  Search, 
  Sparkles, 
  ArrowRight, 
  Check, 
  ChevronRight, 
  Truck, 
  ShieldCheck, 
  Star, 
  Users, 
  Clock, 
  Share2, 
  Terminal, 
  UserPlus, 
  Info, 
  Undo,
  CreditCard,
  Building,
  User,
  Phone,
  Smartphone,
  Mail,
  MapPin,
  Map,
  Hash,
  ArrowLeft,
  X,
  AlertTriangle,
  Minus,
  Plus,
  Filter,
  SlidersHorizontal
} from 'lucide-react';
import { DEMO_PRODUCTS, CATEGORIES } from './data';
import { Product, CartItem, OrderDetails, OrderConfirmation, COUNTRY_CONFIGS, getSupplierCost } from './types';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import SandboxConsole from './components/SandboxConsole';
import BannerDisclaimer from './components/BannerDisclaimer';

// Seed initial active teams for the Pinduoduo Group Buy mechanic
interface ActiveTeam {
  id: string;
  creatorName: string;
  creatorAvatar: string;
  productId: string;
  slotsRemaining: number;
  timeLeftSeconds: number;
}

export default function App() {
  // Navigation & View States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'priceAsc' | 'priceDesc' | 'rating'>('popular');
  const [onlyFreeShipping, setOnlyFreeShipping] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Cart & Orders
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'browse' | 'checkout' | 'confirmation'>('browse');
  const [orderHistory, setOrderHistory] = useState<Array<{
    id: string;
    details: OrderDetails;
    items: CartItem[];
    total: number;
    timestamp: string;
    status: 'Pending Supplier' | 'Simulated Fulfilled';
  }>>([]);
  
  // AliExpress integration debug results
  const [aliExpressDebug, setAliExpressDebug] = useState<any>(null);
  const [isAliExpressLoading, setIsAliExpressLoading] = useState(false);
  const [apiConfig, setApiConfig] = useState({
    aliExpressConfigured: false,
    appKey: 'SIMULATED_KEY_ACTIVE',
    trackingCode: 'DROPCART_DS',
    appUrl: 'http://localhost:3000'
  });

  // Sandbox Console Open State
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);

  // Group Buy States (Pinduoduo)
  const [activeTeams, setActiveTeams] = useState<ActiveTeam[]>([
    { id: 'team-1', creatorName: 'Sophia Lin', creatorAvatar: '👩‍🦰', productId: 'tech-1', slotsRemaining: 1, timeLeftSeconds: 43200 },
    { id: 'team-2', creatorName: 'Liam O\'Connor', creatorAvatar: '🧑', productId: 'home-1', slotsRemaining: 1, timeLeftSeconds: 1540 },
    { id: 'team-3', creatorName: 'Sarah Jenkins', creatorAvatar: '👩', productId: 'fashion-1', slotsRemaining: 1, timeLeftSeconds: 28800 },
    { id: 'team-4', creatorName: 'David K.', creatorAvatar: '👨', productId: 'health-2', slotsRemaining: 1, timeLeftSeconds: 6120 },
  ]);
  const [currentGroupBuyContext, setCurrentGroupBuyContext] = useState<{
    isActive: boolean;
    teamId?: string;
    partnerName?: string;
    isCreator: boolean;
  }>({ isActive: false, isCreator: false });

  // Ticker notifications for social proof (Pinduoduo style)
  const [tickerNotification, setTickerNotification] = useState<string>('');
  
  // Checkout inputs
  const [shippingDetails, setShippingDetails] = useState<OrderDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'US',
    shippingMethod: 'standard',
    paymentMethod: 'mastercard',
    paymentDetails: {
      cardLast4: '4319'
    }
  });

  // Controlled inputs for Payment Details
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  
  const [bankName, setBankName] = useState('Chase Bank');
  const [bankRouting, setBankRouting] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [bankHolder, setBankHolder] = useState('');
  const [bankVerified, setBankVerified] = useState(false);
  const [isVerifyingBank, setIsVerifyingBank] = useState(false);

  const [paypalEmailInput, setPaypalEmailInput] = useState('');
  const [paypalPassword, setPaypalPassword] = useState('');
  const [isPaypalAuthorized, setIsPaypalAuthorized] = useState(false);
  const [isLinkingPaypal, setIsLinkingPaypal] = useState(false);

  // Zambian Mobile Money States
  const [momoProvider, setMomoProvider] = useState('MTN Mobile Money');
  const [momoNumber, setMomoNumber] = useState('');
  const [momoHolderName, setMomoHolderName] = useState('');
  const [momoPinSimulated, setMomoPinSimulated] = useState('');
  const [momoVerified, setMomoVerified] = useState(false);
  const [isVerifyingMomo, setIsVerifyingMomo] = useState(false);

  // Share Copy feedback state
  const [copiedGroupLink, setCopiedGroupLink] = useState(false);

  // Order result state
  const [currentConfirmation, setCurrentConfirmation] = useState<OrderConfirmation | null>(null);

  const activeCountry = COUNTRY_CONFIGS.find(c => c.code === shippingDetails.country) || COUNTRY_CONFIGS[0];

  const getShippingPrice = (method: 'standard' | 'express' | 'fycargo' | 'dhl'): number => {
    switch (method) {
      case 'express': return 9.99;
      case 'fycargo': return 12.99;
      case 'dhl': return 24.99;
      default: return 0;
    }
  };

  const getShippingLabel = (method: 'standard' | 'express' | 'fycargo' | 'dhl'): string => {
    switch (method) {
      case 'standard': return 'AliExpress Standard';
      case 'express': return 'Express Courier';
      case 'fycargo': return 'FYCargo Direct';
      case 'dhl': return 'DHL Express';
      default: return 'Standard';
    }
  };

  // Global pricing and markup configurations (allows user to make items affordable and profitable)
  const [markupPercentage, setMarkupPercentage] = useState<number>(35); // default 35% margin

  const productsWithMarkup = useMemo(() => {
    return DEMO_PRODUCTS.map(p => {
      const supplierCost = getSupplierCost(p);
      const retailPrice = Number((supplierCost * (1 + markupPercentage / 100)).toFixed(2));
      const originalPrice = Number((retailPrice * 1.8).toFixed(2));
      return {
        ...p,
        price: retailPrice,
        originalPrice,
        supplierCost
      };
    });
  }, [markupPercentage]);

  // Parse invite / group buy query links from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const joinGroupParam = params.get('joinGroup');
    const prodIdParam = params.get('prodId');
    const partnerParam = params.get('partner') || 'A Friend';

    if (joinGroupParam && prodIdParam) {
      const product = productsWithMarkup.find(p => p.id === prodIdParam);
      if (product) {
        setSelectedProduct(product);
        setCurrentGroupBuyContext({
          isActive: true,
          teamId: joinGroupParam,
          partnerName: partnerParam,
          isCreator: false
        });
        setTickerNotification(`👋 You've been invited! Join ${partnerParam}'s group and get an instant 25% discount!`);
      }
    }

    // Load AliExpress Server config status
    fetch('/api/config')
      .then(res => res.json())
      .then(data => setApiConfig(data))
      .catch(err => console.error('Failed to load server config', err));
  }, []);

  // Update active team timers every second
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTeams(prev => prev.map(t => {
        if (t.timeLeftSeconds > 1) {
          return { ...t, timeLeftSeconds: t.timeLeftSeconds - 1 };
        } else {
          // Reset timer with new random values to keep feed alive
          return { ...t, timeLeftSeconds: Math.floor(1000 + Math.random() * 50000) };
        }
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Micro-influencer simulated purchaser notifications
  useEffect(() => {
    const notifications = [
      '🎉 Chloe S. just started a group buy for AuraSound ANC Wireless Earbuds!',
      '🔥 Team formed! Marcus and Leo saved 25% on NomadBrew Portable Espresso Maker.',
      '⚡ Only 4 hours left on Liam\'s group buy for Sunset Ambient Projection Lamp.',
      '📦 Standard Delivery processed via AliExpress Dropshipping in 9 days.',
      '✨ Group Buy created! Emma shared a custom invite for Ceramic Humidifier.'
    ];

    const interval = setInterval(() => {
      const randomMsg = notifications[Math.floor(Math.random() * notifications.length)];
      setTickerNotification(randomMsg);
      // Fade out after 6 seconds
      setTimeout(() => {
        setTickerNotification('');
      }, 6000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Helper: Format countdown timers
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours > 0 ? hours + 'h ' : ''}${minutes}m ${seconds}s`;
  };

  // Add Item to cart logic (Handles standard vs Group Buy)
  const handleAddToCart = (product: Product, quantity: number = 1, color?: string, size?: string) => {
    const isGroupBuyMode = currentGroupBuyContext.isActive;
    const itemPrice = isGroupBuyMode ? product.price * 0.75 : product.price; // Pinduoduo 25% discount!

    // Custom properties to mark if this item is a group buy
    const customProduct = {
      ...product,
      price: itemPrice, // Overwrite price with discount in cart
      originalPrice: product.originalPrice,
    };

    setCart(prev => {
      // Check if item is already in cart with matching purchase type (Group Buy vs Regular)
      const existingIdx = prev.findIndex(item => 
        item.product.id === product.id && 
        (isGroupBuyMode ? !!item.selectedSize?.includes('GROUP') : !item.selectedSize?.includes('GROUP'))
      );

      const resolvedSize = isGroupBuyMode 
        ? `[Group Buy with ${currentGroupBuyContext.partnerName || 'Sophia'}] ${size || 'Standard'}`
        : size || 'Standard';

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [...prev, {
        product: customProduct,
        quantity,
        selectedColor: color || 'Default',
        selectedSize: resolvedSize
      }];
    });

    setIsCartOpen(true);
    setTickerNotification(`🛒 Added ${product.title} to your shopping cart!`);
  };

  // Quick Cart Add directly from list
  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    // Default regular buy
    setCurrentGroupBuyContext({ isActive: false, isCreator: false });
    handleAddToCart(product, 1);
  };

  // Handle Join Active Team (Pinduoduo Mode)
  const handleJoinTeam = (team: ActiveTeam, product: Product) => {
    setCurrentGroupBuyContext({
      isActive: true,
      teamId: team.id,
      partnerName: team.creatorName,
      isCreator: false
    });
    // Triggers detail modal with Group Buy activated
    setSelectedProduct(product);
  };

  // Handle Start New Team
  const handleStartNewTeam = (product: Product) => {
    const newTeamId = 'team-' + Math.floor(Math.random() * 100000);
    setCurrentGroupBuyContext({
      isActive: true,
      teamId: newTeamId,
      partnerName: 'Seeking Partner...',
      isCreator: true
    });
    // Triggers detail modal with Group Buy activated
    setSelectedProduct(product);
  };

  const handleRemoveCartItem = (idx: number) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateCartQuantity = (idx: number, change: number) => {
    setCart(prev => {
      const updated = [...prev];
      const newQty = updated[idx].quantity + change;
      if (newQty > 0) {
        updated[idx].quantity = newQty;
      }
      return updated;
    });
  };

  const handleAutofillShipping = (region: 'US' | 'GB' | 'CA' | 'ZM') => {
    if (region === 'US') {
      setShippingDetails(prev => ({
        ...prev,
        fullName: 'Emma Watson',
        phone: '+1 (206) 555-0142',
        email: 'emma.watson@gmail.com',
        address: '1042 Broadway Ave, Suite 300',
        city: 'Seattle',
        postalCode: '98101',
        country: 'US'
      }));
    } else if (region === 'GB') {
      setShippingDetails(prev => ({
        ...prev,
        fullName: 'Oliver Thompson',
        phone: '+44 20 7946 0958',
        email: 'oliver.t@outlook.com',
        address: '221B Baker St',
        city: 'London',
        postalCode: 'NW1 6XE',
        country: 'GB'
      }));
    } else if (region === 'CA') {
      setShippingDetails(prev => ({
        ...prev,
        fullName: 'Liam Tremblay',
        phone: '+1 (416) 555-0199',
        email: 'liam.tremblay@yahoo.ca',
        address: '450 Front St W',
        city: 'Toronto',
        postalCode: 'M5V 1B6',
        country: 'CA'
      }));
    } else if (region === 'ZM') {
      setShippingDetails(prev => ({
        ...prev,
        fullName: 'Mwansa Kabwe',
        phone: '+260 97 785124',
        email: 'mwansa.kabwe@momo.co.zm',
        address: '5421 Great East Road, Northmead',
        city: 'Lusaka',
        postalCode: '10101',
        country: 'ZM',
        paymentMethod: 'mobile_money'
      }));
      setMomoProvider('MTN Mobile Money');
      setMomoNumber('+260 97 785124');
      setMomoHolderName('Mwansa Kabwe');
      setMomoVerified(true);
    }
    setTickerNotification(`✨ Filled delivery details for ${region === 'US' ? 'United States' : region === 'GB' ? 'United Kingdom' : region === 'CA' ? 'Canada' : 'Zambia (MTN/Airtel MoMo)'}!`);
  };

  // Complete checkout forms & initiate order API integration
  const handleCompleteCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const shipping = getShippingPrice(shippingDetails.shippingMethod);
    const total = subtotal + shipping;
    
    const internalOrderId = 'DC-' + Math.floor(100000 + Math.random() * 900000);
    
    // Compile actual payment details selected by the user
    let finalPaymentDetails = {};
    if (shippingDetails.paymentMethod === 'mastercard') {
      const cleanedNum = cardNumber.replace(/\s+/g, '');
      const last4 = cleanedNum.slice(-4) || '4319';
      finalPaymentDetails = {
        cardLast4: last4,
      };
    } else if (shippingDetails.paymentMethod === 'bank') {
      const last4 = bankAccount.slice(-4) || '7890';
      finalPaymentDetails = {
        bankAccountMasked: `${bankName} ••••${last4}`,
      };
    } else if (shippingDetails.paymentMethod === 'paypal') {
      finalPaymentDetails = {
        paypalEmail: paypalEmailInput || 'paypal_user@example.com',
      };
    } else if (shippingDetails.paymentMethod === 'mobile_money') {
      finalPaymentDetails = {
        momoProvider: momoProvider || 'MTN Mobile Money',
        momoNumber: momoNumber || '+260 97 785124',
      };
    } else {
      finalPaymentDetails = {
        cardLast4: '4319'
      };
    }

    const updatedShippingDetails = {
      ...shippingDetails,
      paymentDetails: finalPaymentDetails
    };

    const confirmation: OrderConfirmation = {
      orderId: internalOrderId,
      details: updatedShippingDetails,
      items: [...cart],
      subtotal,
      shipping,
      total,
      date: new Date().toLocaleDateString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setCurrentConfirmation(confirmation);
    setCheckoutStep('confirmation');
    
    // Save order in sandbox history
    const newHistoryOrder = {
      id: internalOrderId,
      details: updatedShippingDetails,
      items: [...cart],
      total,
      timestamp: new Date().toLocaleString(),
      status: 'Pending Supplier' as const
    };
    
    setOrderHistory(prev => [newHistoryOrder, ...prev]);
    setIsCartOpen(false);

    // --- SUBMIT REAL/SIMULATED ORDER TO EXPRESS ALIEXPRESS ROUTE ---
    setIsAliExpressLoading(true);
    setAliExpressDebug(null);

    try {
      // Map frontend items to the AliExpress API item expectations
      const apiItems = cart.map(item => ({
        productId: item.product.id,
        skuAttr: item.selectedColor || 'Default',
        quantity: item.quantity
      }));

      const apiAddress = {
        contactPerson: updatedShippingDetails.fullName,
        phoneNumber: updatedShippingDetails.phone,
        address: updatedShippingDetails.address,
        city: updatedShippingDetails.city,
        province: updatedShippingDetails.city, // Default province same as city
        zip: updatedShippingDetails.postalCode,
        country: updatedShippingDetails.country // 2-digit ISO code
      };

      console.log('Sending API order to backend proxy...', { outOrderId: internalOrderId, address: apiAddress, items: apiItems });

      const response = await fetch('/api/aliexpress/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          outOrderId: internalOrderId,
          address: apiAddress,
          items: apiItems
        })
      });

      const responseData = await response.json();
      setAliExpressDebug(responseData);
      setIsAliExpressLoading(false);

      if (responseData.success) {
        setTickerNotification(`🚀 AliExpress Order Synced Successfully! ID: ${responseData.orderIds?.[0]}`);
      } else {
        setTickerNotification(`⚠️ AliExpress Synced with Error: ${responseData.errorMessage}`);
      }
    } catch (err: any) {
      console.error('Failed calling AliExpress API route:', err);
      setIsAliExpressLoading(false);
      setAliExpressDebug({
        success: false,
        errorMessage: err.message || 'Network loss reaching local proxy server',
        isSimulated: true
      });
    }

    // Reset shopping cart
    setCart([]);
  };

  // Simulate fulfilling order from Sandbox console
  const handleFulfillSimulated = (orderId: string) => {
    setOrderHistory(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'Simulated Fulfilled' as const };
      }
      return o;
    }));
    setTickerNotification(`✅ Order ${orderId} has been simulated as successfully purchased on AliExpress!`);
  };

  // Pinduoduo copiable team links
  const copyGroupLink = (teamId: string, prodId: string) => {
    const link = `${window.location.origin}/?joinGroup=${teamId}&prodId=${prodId}&partner=${encodeURIComponent(shippingDetails.fullName || 'Emma')}`;
    navigator.clipboard.writeText(link);
    setCopiedGroupLink(true);
    setTimeout(() => setCopiedGroupLink(false), 2000);
  };

  // Filtered and sorted products list
  const filteredProducts = productsWithMarkup.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.sourcePlatform.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.verifiedSupplierName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesShipping = !onlyFreeShipping || p.shippingPrice === 0;
    const matchesPrice = p.price <= maxPrice;
    const matchesPlatform = selectedPlatform === 'All' || p.sourcePlatform === selectedPlatform;
    return matchesCategory && matchesSearch && matchesShipping && matchesPrice && matchesPlatform;
  }).sort((a, b) => {
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Default popular: sort by soldCount
    return b.soldCount - a.soldCount;
  });

  return (
    <div className="min-h-screen bg-[#F4F4F7] flex flex-col font-sans text-slate-900 antialiased selection:bg-orange-100 selection:text-orange-950 relative">
      
      {/* 1. DISCLAIMER & DEBUGER HEADER */}
      <BannerDisclaimer onOpenSandbox={() => setIsSandboxOpen(true)} />

      {/* 2. DYNAMIC TICKER NOTIFICATIONS (Pinduoduo Proof) */}
      {tickerNotification && (
        <div className="bg-orange-50 border-b border-orange-100 text-orange-800 text-[11px] font-semibold py-1.5 px-4 text-center transition-all duration-300 animate-fade-in flex items-center justify-center gap-1.5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          <span>{tickerNotification}</span>
        </div>
      )}

      {/* 3. MAIN NAVIGATION */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Platform Name */}
          <div 
            onClick={() => setCheckoutStep('browse')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img 
              src="/src/assets/images/logo_1783851187686.jpg" 
              alt="DropCart Logo" 
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-xl object-contain border border-slate-150 shadow-sm group-hover:scale-105 transition-transform duration-200"
            />
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-800 block leading-tight">
                Drop<span className="text-orange-500">Cart</span>
              </span>
              <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase block">
                AliExpress & PinDuoDuo Sync
              </span>
            </div>
          </div>

          {/* Search Box */}
          {checkoutStep === 'browse' && (
            <div className="flex-1 max-w-md relative hidden sm:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search direct manufacturer products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm bg-slate-100 border-none rounded-full pl-10 pr-4 py-2 focus:bg-white focus:ring-2 focus:ring-orange-400 transition-all outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSandboxOpen(!isSandboxOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-lg text-xs font-semibold transition-all shadow-sm active:scale-95"
            >
              <Terminal className="w-4 h-4 text-amber-500" />
              <span className="hidden md:inline">Sandbox Dashboard</span>
            </button>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-orange-600 px-4 py-2 rounded-full cursor-pointer transition-all relative font-semibold text-sm shadow-sm"
              aria-label="Open Shopping Cart"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              <span className="hidden sm:inline">{cart.length > 0 ? `${cart.reduce((sum, item) => sum + item.quantity, 0)} items` : 'Empty Cart'}</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile search bar */}
      {checkoutStep === 'browse' && (
        <div className="p-3 bg-white border-b border-slate-200 sm:hidden">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm bg-slate-100 border-none rounded-full pl-9 pr-8 py-2.5 focus:bg-white focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>
        </div>
      )}

      {/* 4. MAIN BROWSE VIEW */}
      {checkoutStep === 'browse' && (
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-8" id="browse-view">
          
          {/* Pinduoduo Banner Header */}
          <div className="bg-gradient-to-r from-orange-500 to-rose-500 rounded-2xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute right-0 top-0 opacity-10 font-bold text-9xl pointer-events-none -mt-4 -mr-4">
              拼
            </div>
            <div className="space-y-3 z-10 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                <Users className="w-3.5 h-3.5" />
                Social Dropshipping Activator
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-none">
                Start a Team Buy, Save 25% Instantly!
              </h2>
              <p className="text-sm text-orange-50 font-medium max-w-xl">
                Partner directly with buyers around the globe. When a team forms, orders are processed and shipped directly from certified AliExpress manufacturers.
              </p>
            </div>
            <div className="flex gap-2 shrink-0 z-10 w-full md:w-auto justify-center">
              <button 
                onClick={() => {
                  // Scroll to gadgets
                  setSelectedCategory('Tech & Gadgets');
                }}
                className="px-5 py-2.5 bg-white text-orange-700 hover:bg-orange-50 font-bold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                Explore Team Deals
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                  selectedCategory === cat
                    ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Visual Interactive Search & Filter Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            {/* Sourcing Channel Quick Filters */}
            <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mr-1.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Verified Sourcing Network:
              </span>
              {[
                { name: 'All', label: '🌐 All Factories' },
                { name: 'Pinduoduo', label: '🔴 Pinduoduo' },
                { name: 'Taobao', label: '🟠 Taobao' },
                { name: 'JD.com', label: '🔴 JD.com' },
                { name: '1688', label: '🟡 1688 Factory' },
                { name: 'Alibaba', label: '🔵 Alibaba Gold' }
              ].map((plat) => {
                const isActive = selectedPlatform === plat.name;
                let activeStyle = '';
                if (isActive) {
                  if (plat.name === 'All') activeStyle = 'bg-slate-900 border-slate-900 text-white';
                  else if (plat.name === 'Pinduoduo') activeStyle = 'bg-red-600 border-red-600 text-white shadow-sm';
                  else if (plat.name === 'Taobao') activeStyle = 'bg-orange-600 border-orange-600 text-white shadow-sm';
                  else if (plat.name === 'JD.com') activeStyle = 'bg-rose-600 border-rose-600 text-white shadow-sm';
                  else if (plat.name === '1688') activeStyle = 'bg-amber-600 border-amber-600 text-white shadow-sm';
                  else if (plat.name === 'Alibaba') activeStyle = 'bg-blue-600 border-blue-600 text-white shadow-sm';
                } else {
                  activeStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700';
                }
                return (
                  <button
                    key={plat.name}
                    type="button"
                    onClick={() => {
                      setSelectedPlatform(plat.name);
                      setTickerNotification(`🇨🇳 Filtered by direct verified source: ${plat.name === 'All' ? 'All Manufacturers' : plat.name}`);
                    }}
                    className={`px-3 py-1.5 border rounded-lg text-xs font-bold transition-all active:scale-95 cursor-pointer ${activeStyle}`}
                  >
                    {plat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search input with live results counter */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search products by keyword, category, or manufacturer name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-orange-400 rounded-xl pl-10 pr-10 py-2.5 transition-all outline-none"
                />
                {searchQuery ? (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] bg-slate-100 border border-slate-200 text-slate-400 font-bold uppercase px-1.5 py-0.5 rounded">
                    Live
                  </div>
                )}
              </div>

              {/* Sorting and Filter controls */}
              <div className="flex items-center gap-2.5 flex-wrap">
                {/* Sort Option */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-slate-400 font-bold uppercase whitespace-nowrap">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg px-2.5 py-2 outline-none focus:border-orange-400 transition-all cursor-pointer"
                  >
                    <option value="popular">🔥 Most Popular</option>
                    <option value="priceAsc">💲 Price: Low to High</option>
                    <option value="priceDesc">💲 Price: High to Low</option>
                    <option value="rating">⭐️ Top Rated</option>
                  </select>
                </div>

                {/* Free Shipping Toggle */}
                <button
                  type="button"
                  onClick={() => setOnlyFreeShipping(!onlyFreeShipping)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    onlyFreeShipping
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Free Shipping</span>
                  {onlyFreeShipping && <Check className="w-3 h-3 text-emerald-600" />}
                </button>

                {/* Price quick filters */}
                <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                  <button
                    type="button"
                    onClick={() => setMaxPrice(100)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-extrabold uppercase transition-all ${
                      maxPrice === 100
                        ? 'bg-white text-slate-800 shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    All Prices
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaxPrice(20)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-extrabold uppercase transition-all ${
                      maxPrice === 20
                        ? 'bg-orange-500 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Under $20
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaxPrice(50)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-extrabold uppercase transition-all ${
                      maxPrice === 50
                        ? 'bg-orange-500 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Under $50
                  </button>
                </div>

                {/* Reset button if any filter is dirty */}
                {(searchQuery || onlyFreeShipping || maxPrice !== 100 || sortBy !== 'popular' || selectedCategory !== 'All' || selectedPlatform !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setOnlyFreeShipping(false);
                      setMaxPrice(100);
                      setSortBy('popular');
                      setSelectedCategory('All');
                      setSelectedPlatform('All');
                      setTickerNotification('✨ Cleared all active catalog search filters!');
                    }}
                    className="px-2.5 py-2 rounded-lg bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-600 text-xs font-bold transition-all flex items-center gap-1 active:scale-95 cursor-pointer"
                  >
                    <Undo className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Hot search tags suggestions */}
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mr-1 flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3 text-orange-500" />
                Popular Searches:
              </span>
              {[
                { label: '🎧 ANC Earbuds', query: 'earbuds' },
                { label: '☕ Espresso Maker', query: 'espresso' },
                { label: '💡 Sunset Lamp', query: 'sunset' },
                { label: '💳 Slim Wallet', query: 'wallet' },
                { label: '🎒 Sports Bag', query: 'backpack' },
                { label: '💇 Hair Clippers', query: 'clippers' },
                { label: '⚖️ Smart Scale', query: 'scale' }
              ].map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag.query);
                    setTickerNotification(`🔍 Applied search tag: "${tag.label.split(' ').slice(1).join(' ')}"`);
                  }}
                  className={`px-2.5 py-1 rounded-full border text-slate-600 bg-slate-50 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-700 transition-all font-medium text-[11px] flex items-center gap-1 cursor-pointer ${
                    searchQuery.toLowerCase() === tag.query.toLowerCase() ? 'bg-orange-50 border-orange-300 text-orange-700 font-bold' : 'border-slate-200'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Teams Waiting for Partners Banner (Pinduoduo Concept) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-6 bg-orange-500 rounded-full"></div>
                <h3 className="font-extrabold text-base text-slate-900 tracking-tight">Active Team Buys Need Partners</h3>
              </div>
              <span className="text-xs font-bold text-orange-600 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 animate-spin" />
                Live matches ending soon
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeTeams.map((team) => {
                const associatedProduct = DEMO_PRODUCTS.find(p => p.id === team.productId);
                if (!associatedProduct) return null;
                
                return (
                  <div 
                    key={team.id}
                    className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:shadow-md transition-all relative overflow-hidden bg-gradient-to-b from-white to-orange-50/10"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-2xl bg-orange-50 w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-inner">
                        {team.creatorAvatar}
                      </div>
                      <div className="space-y-0.5 truncate flex-1">
                        <span className="font-bold text-xs text-slate-900 block truncate">{team.creatorName}</span>
                        <span className="text-[10px] text-slate-400 font-semibold block">Wants group discount</span>
                        <span className="text-orange-600 text-[11px] font-extrabold truncate block">{associatedProduct.title}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 mt-1">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-400 font-semibold block">Group Buy Price:</span>
                        <span className="font-extrabold text-sm text-orange-600">${(associatedProduct.price * 0.75).toFixed(2)}</span>
                      </div>
                      <button 
                        onClick={() => handleJoinTeam(team, associatedProduct)}
                        className="py-1.5 px-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95 flex items-center gap-1"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Join Team
                      </button>
                    </div>

                    {/* Timer indicator */}
                    <div className="absolute top-2 right-3 flex items-center gap-1 bg-orange-100 text-orange-700 text-[9px] px-2 py-0.5 rounded font-bold">
                      <Clock className="w-3 h-3" />
                      <span>{formatTime(team.timeLeftSeconds)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Products Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-lg text-slate-950 tracking-tight">
                {selectedCategory === 'All' ? 'Trending Direct Supplier Goods' : `${selectedCategory} Products`}
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                {filteredProducts.length} verified products available
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium text-sm">No items match your criteria.</p>
                <button 
                  onClick={() => { 
                    setSelectedCategory('All'); 
                    setSearchQuery(''); 
                    setOnlyFreeShipping(false);
                    setMaxPrice(100);
                    setSortBy('popular');
                    setSelectedPlatform('All');
                  }}
                  className="mt-3 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg cursor-pointer transition-all active:scale-95"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="flex flex-col h-full relative group">
                    <ProductCard 
                      product={product}
                      onViewDetails={(prod) => {
                        // Reset standard buy context
                        setCurrentGroupBuyContext({ isActive: false, isCreator: false });
                        setSelectedProduct(prod);
                      }}
                      onAddToCart={handleQuickAdd}
                    />
                    
                    {/* Extra Pinduoduo interactive overlay trigger on card */}
                    <div className="absolute bottom-16 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartNewTeam(product);
                        }}
                        className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-lg font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 active:scale-95"
                      >
                        <Users className="w-3.5 h-3.5" />
                        Start Team -25%
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      )}

      {/* 5. CHECKOUT FLOW COMPONENT */}
      {checkoutStep === 'checkout' && (
        <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full font-sans" id="checkout-view">
          
          <button 
            onClick={() => setCheckoutStep('browse')}
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 text-xs font-bold mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column: Delivery Form */}
            <form onSubmit={handleCompleteCheckout} className="md:col-span-7 space-y-6">
              
              {/* Header */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">Delivery & Shipping Address</h3>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Quick Demo Autofill:</span>
                    <button
                      type="button"
                      onClick={() => handleAutofillShipping('US')}
                      className="px-2 py-0.5 bg-orange-50 border border-orange-200 text-orange-600 rounded text-[10px] font-bold hover:bg-orange-100 transition-colors"
                    >
                      🇺🇸 US Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAutofillShipping('GB')}
                      className="px-2 py-0.5 bg-orange-50 border border-orange-200 text-orange-600 rounded text-[10px] font-bold hover:bg-orange-100 transition-colors"
                    >
                      🇬🇧 UK Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAutofillShipping('CA')}
                      className="px-2 py-0.5 bg-orange-50 border border-orange-200 text-orange-600 rounded text-[10px] font-bold hover:bg-orange-100 transition-colors"
                    >
                      🇨🇦 CA Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAutofillShipping('ZM')}
                      className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-[10px] font-bold hover:bg-emerald-100 transition-colors"
                    >
                      🇿🇲 Zambia MoMo
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-400">Order details will be securely calculated and forwarded directly to the supplier API.</p>
              </div>

              {/* Form card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
                
                {/* Full name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Receiver's Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Emma Watson"
                      value={shippingDetails.fullName}
                      onChange={(e) => setShippingDetails(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Contact info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Telephone Number</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="tel" 
                        required
                        placeholder="e.g. +1 (555) 019-2834"
                        value={shippingDetails.phone}
                        onChange={(e) => setShippingDetails(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. emma@example.com"
                        value={shippingDetails.email}
                        onChange={(e) => setShippingDetails(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Street address */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Street Address</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. 1042 Broadway Ave, Suite 300"
                      value={shippingDetails.address}
                      onChange={(e) => setShippingDetails(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* City and Postal code */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">City / Town</label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Seattle"
                        value={shippingDetails.city}
                        onChange={(e) => setShippingDetails(prev => ({ ...prev, city: e.target.value }))}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Postal / Zip Code</label>
                    <div className="relative">
                      <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. 98101"
                        value={shippingDetails.postalCode}
                        onChange={(e) => setShippingDetails(prev => ({ ...prev, postalCode: e.target.value }))}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Country dropdown */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Country / Region</label>
                  <div className="relative">
                    <Map className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={shippingDetails.country}
                      onChange={(e) => {
                        const targetCountryCode = e.target.value;
                        const config = COUNTRY_CONFIGS.find(c => c.code === targetCountryCode);
                        setShippingDetails(prev => {
                          const isAfricanMomo = config && config.momoProviders.length > 0 && 
                            !['US', 'GB', 'EU', 'CA', 'AU'].includes(targetCountryCode);
                          return { 
                            ...prev, 
                            country: targetCountryCode,
                            paymentMethod: isAfricanMomo ? 'mobile_money' : 'mastercard'
                          };
                        });
                        if (config && config.momoProviders.length > 0) {
                          setMomoProvider(config.momoProviders[0].value);
                          setMomoNumber('');
                          setMomoHolderName('');
                        }
                      }}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 focus:bg-white focus:border-orange-500 transition-all outline-none text-slate-700 font-medium"
                    >
                      {COUNTRY_CONFIGS.map(c => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} ({c.currency})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Shipping speed toggle */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Select Shipping Speed</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <label className={`border rounded-lg p-3 flex flex-col justify-between cursor-pointer transition-all ${
                      shippingDetails.shippingMethod === 'standard' 
                        ? 'border-orange-500 bg-orange-50/20 text-orange-950'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}>
                      <input 
                        type="radio" 
                        name="shipping" 
                        value="standard" 
                        checked={shippingDetails.shippingMethod === 'standard'}
                        onChange={() => setShippingDetails(prev => ({ ...prev, shippingMethod: 'standard' }))}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between font-bold">
                        <span>AliExpress Standard</span>
                        <span className="text-emerald-600">FREE</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">Takes 8-12 business days (Insured)</span>
                    </label>

                    <label className={`border rounded-lg p-3 flex flex-col justify-between cursor-pointer transition-all ${
                      shippingDetails.shippingMethod === 'express' 
                        ? 'border-orange-500 bg-orange-50/20 text-orange-950'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}>
                      <input 
                        type="radio" 
                        name="shipping" 
                        value="express"
                        checked={shippingDetails.shippingMethod === 'express'}
                        onChange={() => setShippingDetails(prev => ({ ...prev, shippingMethod: 'express' }))}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between font-bold">
                        <span>Express Courier</span>
                        <span className="text-slate-700">+$9.99</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">Takes 5-8 days via EMS Air</span>
                    </label>

                    <label className={`border rounded-lg p-3 flex flex-col justify-between cursor-pointer transition-all ${
                      shippingDetails.shippingMethod === 'fycargo' 
                        ? 'border-orange-500 bg-orange-50/20 text-orange-950'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}>
                      <input 
                        type="radio" 
                        name="shipping" 
                        value="fycargo"
                        checked={shippingDetails.shippingMethod === 'fycargo'}
                        onChange={() => setShippingDetails(prev => ({ ...prev, shippingMethod: 'fycargo' }))}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between font-bold">
                        <span className="flex items-center gap-1">✈️ FYCargo Direct</span>
                        <span className="text-slate-700">+$12.99</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">Takes 6-9 days via FYCargo consolidator</span>
                    </label>

                    <label className={`border rounded-lg p-3 flex flex-col justify-between cursor-pointer transition-all ${
                      shippingDetails.shippingMethod === 'dhl' 
                        ? 'border-orange-500 bg-orange-50/20 text-orange-950'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}>
                      <input 
                        type="radio" 
                        name="shipping" 
                        value="dhl"
                        checked={shippingDetails.shippingMethod === 'dhl'}
                        onChange={() => setShippingDetails(prev => ({ ...prev, shippingMethod: 'dhl' }))}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between font-bold">
                        <span className="flex items-center gap-1">🚀 DHL Express</span>
                        <span className="text-slate-700">+$24.99</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">Takes 3-5 days via DHL Premium Air</span>
                    </label>
                  </div>
                </div>

              </div>

              {/* simulated payment gateway selection */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Payment Gateway (Secure Sandbox)</span>
                
                <div className="space-y-3 text-xs text-slate-500">
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-2.5 text-amber-800">
                    <Info className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                    <div className="leading-relaxed">
                      All payment integrations are pre-configured to simulate secure routing. To inspect mock transaction data or read direct API integration codes, expand the <strong className="text-slate-900 underline hover:text-amber-600 cursor-pointer" onClick={() => setIsSandboxOpen(true)}>Sandbox console</strong>.
                    </div>
                  </div>

                  {/* Payment option selector tabs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShippingDetails(prev => ({ ...prev, paymentMethod: 'mastercard' }))}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                        shippingDetails.paymentMethod === 'mastercard'
                          ? 'border-orange-500 bg-orange-50/20 text-slate-900 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-500'
                      }`}
                    >
                      <CreditCard className={`w-5 h-5 ${shippingDetails.paymentMethod === 'mastercard' ? 'text-orange-500' : 'text-slate-400'}`} />
                      <span className="font-bold block text-[10px] leading-tight">Mastercard</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingDetails(prev => ({ ...prev, paymentMethod: 'bank' }))}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                        shippingDetails.paymentMethod === 'bank'
                          ? 'border-orange-500 bg-orange-50/20 text-slate-900 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-500'
                      }`}
                    >
                      <Building className={`w-5 h-5 ${shippingDetails.paymentMethod === 'bank' ? 'text-orange-500' : 'text-slate-400'}`} />
                      <span className="font-bold block text-[10px] leading-tight">Bank Account</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingDetails(prev => ({ ...prev, paymentMethod: 'paypal' }))}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                        shippingDetails.paymentMethod === 'paypal'
                          ? 'border-orange-500 bg-orange-50/20 text-slate-900 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-500'
                      }`}
                    >
                      <span className="font-extrabold text-[13px] tracking-tight text-blue-600 font-serif italic block -mb-0.5 mt-1">PayPal</span>
                      <span className="font-bold block text-[10px] leading-tight">Express Pay</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingDetails(prev => ({ ...prev, paymentMethod: 'mobile_money' }))}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                        shippingDetails.paymentMethod === 'mobile_money'
                          ? 'border-orange-500 bg-orange-50/20 text-slate-900 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-500'
                      }`}
                    >
                      <Smartphone className={`w-5 h-5 ${shippingDetails.paymentMethod === 'mobile_money' ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <span className="font-bold block text-[10px] leading-tight">Zambian MoMo</span>
                    </button>
                  </div>

                  {/* Payment inputs fields based on selected method */}
                  <div className="mt-3 p-4 bg-slate-50/80 rounded-xl border border-slate-100 space-y-3 text-left">
                    
                    {/* 1. MASTERCARD DETAILS */}
                    {shippingDetails.paymentMethod === 'mastercard' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Mastercard SecureCode Simulator</span>
                          <button
                            type="button"
                            onClick={() => {
                              setCardNumber('5100 1234 5678 4319');
                              setCardHolder(shippingDetails.fullName || 'Emma Watson');
                              setCardExpiry('12/28');
                              setTickerNotification('💳 Pre-filled secure Mastercard sandbox credentials!');
                            }}
                            className="text-[10px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 font-bold hover:bg-orange-100 transition-colors cursor-pointer"
                          >
                            ⚡ Autofill Demo Card
                          </button>
                        </div>

                        {/* Interactive Credit Card Widget */}
                        <div className="relative w-full h-32 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 text-white flex flex-col justify-between shadow-md overflow-hidden">
                          {/* Mastercard abstract background circles */}
                          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-orange-500/10 rounded-full blur-xl" />
                          <div className="absolute right-12 top-4 w-12 h-12 bg-red-500/10 rounded-full blur-lg" />
                          
                          <div className="flex justify-between items-start">
                            <span className="text-slate-400 text-[10px] font-mono uppercase tracking-widest">DropCart Titanium</span>
                            {/* Mastercard circles */}
                            <div className="flex -space-x-2">
                              <div className="w-5 h-5 bg-red-500 rounded-full opacity-90" />
                              <div className="w-5 h-5 bg-amber-500 rounded-full opacity-90" />
                            </div>
                          </div>

                          <div className="text-center font-mono text-sm tracking-widest text-slate-100 my-1">
                            {cardNumber || '•••• •••• •••• 4319'}
                          </div>

                          <div className="flex justify-between items-end text-[10px] font-mono uppercase text-slate-300">
                            <div className="truncate max-w-[170px]">
                              <span className="text-[8px] text-slate-500 block mb-0.5">Cardholder</span>
                              <span className="truncate block">{cardHolder || shippingDetails.fullName || 'GUEST PURCHASER'}</span>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-[8px] text-slate-500 block mb-0.5">Expires</span>
                              <span>{cardExpiry || '12/28'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Inputs fields */}
                        <div className="space-y-2.5">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-600 uppercase block">Cardholder Name</label>
                            <input
                              type="text"
                              required
                              value={cardHolder}
                              placeholder={shippingDetails.fullName || 'e.g. Sophia Lin'}
                              onChange={(e) => setCardHolder(e.target.value)}
                              className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-orange-500 transition-all outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2 space-y-1">
                              <label className="text-[10px] font-bold text-slate-600 uppercase block">Card Number</label>
                              <input
                                type="text"
                                required
                                value={cardNumber}
                                maxLength={19}
                                placeholder="5100 1234 5678 4319"
                                onChange={(e) => {
                                  // Auto format with spaces
                                  let val = e.target.value.replace(/\D/g, '');
                                  let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                                  setCardNumber(formatted);
                                }}
                                className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-orange-500 transition-all outline-none"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-600 uppercase block">Exp (MM/YY)</label>
                              <input
                                type="text"
                                required
                                value={cardExpiry}
                                maxLength={5}
                                placeholder="12/28"
                                onChange={(e) => {
                                  let val = e.target.value.replace(/\D/g, '');
                                  if (val.length > 2) {
                                    val = val.slice(0, 2) + '/' + val.slice(2, 4);
                                  }
                                  setCardExpiry(val);
                                }}
                                className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-orange-500 transition-all outline-none text-center"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 2. BANK ACCOUNT DETAILS */}
                    {shippingDetails.paymentMethod === 'bank' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Open Banking Account Sync</span>
                          <button
                            type="button"
                            onClick={() => {
                              setBankRouting('021000021');
                              setBankAccount('300054237890');
                              setBankHolder(shippingDetails.fullName || 'Emma Watson');
                              setBankName('Chase Bank');
                              setTickerNotification('🏦 Pre-filled open banking sandbox account credentials!');
                            }}
                            className="text-[10px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 font-bold hover:bg-orange-100 transition-colors cursor-pointer"
                          >
                            ⚡ Autofill Demo Account
                          </button>
                        </div>

                        <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-3">
                          <div className="space-y-2.5">
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase block">Select Bank</label>
                                <select
                                  value={bankName}
                                  onChange={(e) => setBankName(e.target.value)}
                                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 outline-none"
                                >
                                  <option value="Chase Bank">Chase Bank</option>
                                  <option value="Bank of America">Bank of America</option>
                                  <option value="Wells Fargo">Wells Fargo</option>
                                  <option value="HSBC">HSBC</option>
                                  <option value="Barclays">Barclays</option>
                                  <option value="Standard Bank">Standard Bank</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase block">Account Holder</label>
                                <input
                                  type="text"
                                  required={shippingDetails.paymentMethod === 'bank'}
                                  value={bankHolder}
                                  placeholder={shippingDetails.fullName || 'e.g. Sophia Lin'}
                                  onChange={(e) => setBankHolder(e.target.value)}
                                  className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-2 focus:border-orange-500 transition-all outline-none"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase block">Routing (9 Digits)</label>
                                <input
                                  type="text"
                                  required={shippingDetails.paymentMethod === 'bank'}
                                  maxLength={9}
                                  value={bankRouting}
                                  placeholder="021000021"
                                  onChange={(e) => setBankRouting(e.target.value.replace(/\D/g, ''))}
                                  className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg px-2.5 py-2 focus:border-orange-500 transition-all outline-none"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase block">Account Number</label>
                                <input
                                  type="text"
                                  required={shippingDetails.paymentMethod === 'bank'}
                                  maxLength={17}
                                  value={bankAccount}
                                  placeholder="••••••••7890"
                                  onChange={(e) => setBankAccount(e.target.value.replace(/\D/g, ''))}
                                  className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg px-2.5 py-2 focus:border-orange-500 transition-all outline-none"
                                />
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setIsVerifyingBank(true);
                              setTimeout(() => {
                                setIsVerifyingBank(false);
                                setBankVerified(true);
                                setTickerNotification('🏦 Open Banking credentials successfully authorized!');
                              }, 1200);
                            }}
                            disabled={isVerifyingBank || !bankAccount || !bankRouting}
                            className={`w-full py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                              bankVerified 
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed'
                            }`}
                          >
                            {isVerifyingBank ? (
                              <>
                                <span className="w-3.5 h-3.5 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                                Connecting to Bank API...
                              </>
                            ) : bankVerified ? (
                              <>
                                <Check className="w-4 h-4 text-emerald-600" />
                                Account Linked & Verified!
                              </>
                            ) : (
                              'Authorize & Connect Account (Open Banking)'
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* 3. PAYPAL DETAILS */}
                    {shippingDetails.paymentMethod === 'paypal' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">PayPal Express Checkout Sync</span>
                          <button
                            type="button"
                            onClick={() => {
                              setPaypalEmailInput(shippingDetails.email || 'guest@paypal.com');
                              setPaypalPassword('demo-paypal-secret-pass');
                              setTickerNotification('💳 Pre-filled PayPal Express Checkout credentials!');
                            }}
                            className="text-[10px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 font-bold hover:bg-orange-100 transition-colors cursor-pointer"
                          >
                            ⚡ Autofill Demo Account
                          </button>
                        </div>

                        <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-3">
                          {isPaypalAuthorized ? (
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 flex items-center justify-between text-blue-900">
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-[14px] font-serif italic text-blue-600">PayPal</span>
                                <span className="text-xs font-semibold">Linked ({paypalEmailInput || shippingDetails.email || 'guest@paypal.com'})</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setIsPaypalAuthorized(false)}
                                className="text-[10px] text-slate-400 hover:text-slate-600 underline font-bold"
                              >
                                Disconnect
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2.5">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase block">PayPal Email</label>
                                <input
                                  type="email"
                                  required={shippingDetails.paymentMethod === 'paypal'}
                                  value={paypalEmailInput}
                                  placeholder={shippingDetails.email || 'your_paypal_email@example.com'}
                                  onChange={(e) => setPaypalEmailInput(e.target.value)}
                                  className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 transition-all outline-none"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase block">Password</label>
                                <input
                                  type="password"
                                  required={shippingDetails.paymentMethod === 'paypal'}
                                  value={paypalPassword}
                                  placeholder="••••••••••••••"
                                  onChange={(e) => setPaypalPassword(e.target.value)}
                                  className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-500 transition-all outline-none"
                                />
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setIsLinkingPaypal(true);
                                  setTimeout(() => {
                                    setIsLinkingPaypal(false);
                                    setIsPaypalAuthorized(true);
                                    setTickerNotification('💳 PayPal sandbox account authorized successfully!');
                                  }, 1000);
                                }}
                                disabled={isLinkingPaypal || !paypalEmailInput || !paypalPassword}
                                className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                {isLinkingPaypal ? (
                                  <>
                                    <span className="w-3.5 h-3.5 border-2 border-slate-800 border-t-white rounded-full animate-spin" />
                                    Authorizing PayPal account...
                                  </>
                                ) : (
                                  'Link & Authorize PayPal Account'
                                )}
                              </button>
                            </div>
                          )}

                          <div className="text-[9px] text-slate-400 text-center">
                            By linking PayPal, checkout bypasses manual authentication and routes securely via instant client credentials.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 4. ZAMBIAN MOBILE MONEY DETAILS */}
                    {shippingDetails.paymentMethod === 'mobile_money' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Zambian Mobile Money Sync (ZMW)</span>
                          <button
                            type="button"
                            onClick={() => {
                              setMomoProvider('MTN Mobile Money');
                              setMomoNumber('+260 97 785124');
                              setMomoHolderName(shippingDetails.fullName || 'Mwansa Kabwe');
                              setMomoPinSimulated('4319');
                              setTickerNotification('📲 Pre-filled Zambian Mobile Money sandbox account details!');
                            }}
                            className="text-[10px] text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 font-bold hover:bg-orange-100 transition-colors cursor-pointer"
                          >
                            ⚡ Autofill MoMo Account
                          </button>
                        </div>

                        <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-3">
                          {momoVerified ? (
                            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100 flex items-center justify-between text-emerald-900">
                              <div className="flex items-center gap-2">
                                <Smartphone className="w-4 h-4 text-emerald-600 shrink-0" />
                                <div>
                                  <span className="text-xs font-bold text-emerald-800 block">{momoProvider} Active</span>
                                  <span className="text-[10px] text-emerald-600 font-mono">Linked Number: {momoNumber} ({momoHolderName})</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => setMomoVerified(false)}
                                className="text-[10px] text-slate-400 hover:text-slate-600 underline font-bold shrink-0"
                              >
                                Disconnect
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2.5">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-600 uppercase block">MoMo Network</label>
                                  <select
                                    value={momoProvider}
                                    onChange={(e) => setMomoProvider(e.target.value)}
                                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 focus:border-emerald-500 transition-all outline-none text-slate-700 font-medium"
                                  >
                                    {activeCountry.momoProviders.map(prov => (
                                      <option key={prov.value} value={prov.value}>
                                        {prov.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-600 uppercase block">Registered Name</label>
                                  <input
                                    type="text"
                                    required={shippingDetails.paymentMethod === 'mobile_money'}
                                    value={momoHolderName}
                                    placeholder={shippingDetails.fullName || activeCountry.placeholderName}
                                    onChange={(e) => setMomoHolderName(e.target.value)}
                                    className="w-full text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:border-emerald-500 transition-all outline-none"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-600 uppercase block">MoMo Number</label>
                                  <input
                                    type="text"
                                    required={shippingDetails.paymentMethod === 'mobile_money'}
                                    value={momoNumber}
                                    placeholder={activeCountry.placeholderPhone}
                                    onChange={(e) => setMomoNumber(e.target.value)}
                                    className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:border-emerald-500 transition-all outline-none"
                                  />
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-600 uppercase block">Secure PIN Code</label>
                                  <input
                                    type="password"
                                    required={shippingDetails.paymentMethod === 'mobile_money'}
                                    maxLength={6}
                                    value={momoPinSimulated}
                                    placeholder="••••"
                                    onChange={(e) => setMomoPinSimulated(e.target.value.replace(/\D/g, ''))}
                                    className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:border-emerald-500 transition-all outline-none"
                                  />
                                </div>
                              </div>

                              {/* Exchange estimation helper banner */}
                              <div className="bg-emerald-50/50 rounded-lg border border-emerald-100 p-2.5 text-[10px] text-emerald-800 leading-relaxed flex items-start gap-1.5">
                                <Info className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                  <span className="font-bold">Estimated local rate:</span> $1 USD = {activeCountry.currencySymbol}{activeCountry.rateToUsd.toFixed(2)} {activeCountry.currency} ({activeCountry.name}). Total bill translates to approximately <span className="font-bold font-mono">{activeCountry.currencySymbol}{((cart.reduce((acc, i) => acc + (i.product.price * i.quantity), 0) + getShippingPrice(shippingDetails.shippingMethod)) * activeCountry.rateToUsd).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {activeCountry.currency}</span>.
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setIsVerifyingMomo(true);
                                  setTimeout(() => {
                                    setIsVerifyingMomo(false);
                                    setMomoVerified(true);
                                    setTickerNotification(`📲 Mobile Money STK PIN-push requested! Authorization complete on ${momoProvider} sandbox simulation.`);
                                  }, 1200);
                                }}
                                disabled={isVerifyingMomo || !momoNumber || !momoHolderName}
                                className={`w-full py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                                  momoVerified 
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                    : 'bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed'
                                }`}
                              >
                                {isVerifyingMomo ? (
                                  <>
                                    <span className="w-3.5 h-3.5 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                                    Pushing {momoProvider || 'Mobile Money'} USSD STK popup...
                                  </>
                                ) : momoVerified ? (
                                  <>
                                    <Check className="w-4 h-4 text-emerald-600" />
                                    Account Linked & Verified!
                                  </>
                                ) : (
                                  `Authorize & Link ${momoProvider || 'Mobile Money'} Account`
                                )}
                              </button>
                            </div>
                          )}

                          <div className="text-[9px] text-slate-400 text-center">
                            By linking your mobile wallet, our dropshipping provider system integrates Airtel, MTN, and Zamtel instant USSD pull transfers.
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Complete checkout button */}
              <button 
                type="submit"
                className="w-full py-3 px-6 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-orange-100 transition-all active:scale-95"
              >
                <span>Authorize Simulation Order Placement</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>

            {/* Right Column: Order summary & Cart checkout list */}
            <div className="md:col-span-5 space-y-6">
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">Purchase Summary</h3>
              
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm">
                
                {/* Cart list preview */}
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item, index) => (
                    <div key={index} className="flex gap-3 pb-3 border-b border-slate-100 text-xs justify-between">
                      <div className="w-12 h-12 rounded-lg bg-slate-50 overflow-hidden shrink-0">
                        <img src={item.product.imageUrl} alt={item.product.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 truncate space-y-0.5">
                        <h5 className="font-semibold text-slate-800 truncate">{item.product.title}</h5>
                        <div className="text-[10px] text-slate-400 font-medium">Qty: {item.quantity} | {item.selectedColor}</div>
                        {item.selectedSize?.includes('Group Buy') && (
                          <div className="inline-block text-[9px] bg-orange-50 text-orange-600 font-bold px-1.5 py-0.2 rounded mt-0.5">
                            Pinduoduo Team Price Active (-25%)
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="font-bold block">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotals calculations */}
                <div className="space-y-2 border-t border-slate-200 pt-4 text-xs font-semibold">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal Products:</span>
                    <span>${cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Vendor Shipping:</span>
                    <span>
                      {shippingDetails.shippingMethod === 'standard' 
                        ? 'FREE (AliExpress Standard)' 
                        : `$${getShippingPrice(shippingDetails.shippingMethod).toFixed(2)} (${getShippingLabel(shippingDetails.shippingMethod)})`}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Duty / Tax:</span>
                    <span>$0.00 (Dropship Protected)</span>
                  </div>
                  
                  {/* SAVINGS TICKER */}
                  {cart.some(i => i.selectedSize?.includes('Group Buy')) && (
                    <div className="flex justify-between text-orange-600 bg-orange-50/50 p-2 rounded border border-orange-100 text-[11px] font-bold">
                      <span>Total Social Buying Savings:</span>
                      <span>-${cart.reduce((sav, item) => sav + ((item.product.price / 0.75 * 0.25) * item.quantity), 0).toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-900 text-sm font-extrabold pt-2 border-t border-slate-200">
                    <span>Final Amount:</span>
                    <span>
                      ${(cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) + 
                        getShippingPrice(shippingDetails.shippingMethod)).toFixed(2)}
                    </span>
                  </div>
                </div>

              </div>

              {/* Guarantees card */}
              <div className="bg-slate-50 rounded-2xl p-4 space-y-3 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">Dropshipping Delivery Assurances</span>
                <div className="space-y-2.5 text-xs text-slate-600">
                  <div className="flex gap-2 items-start">
                    <Truck className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <span><strong>AliExpress Direct Courier:</strong> Automated tracking sync. Once order is compiled, tracking code updates automatically.</span>
                  </div>
                  <div className="flex gap-2 items-start">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Full Escrow Protection:</strong> Funds stay protected until confirmation of customer receipt.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </main>
      )}

      {/* 6. ORDER CONFIRMATION VIEW */}
      {checkoutStep === 'confirmation' && currentConfirmation && (
        <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full text-center font-sans" id="confirmation-view">
          
          {/* Main Success Circle */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10 shadow-xl space-y-6 max-w-xl mx-auto">
            
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 tracking-tight">Order Placed Successfully!</h2>
              <p className="text-xs text-slate-400">Order Ref: <span className="font-mono text-slate-800 font-bold">{currentConfirmation.orderId}</span></p>
              <p className="text-xs text-emerald-600 font-semibold">Simulated transaction finished successfully.</p>
            </div>

            {/* Pinduoduo Group Buy Formed visual */}
            {currentConfirmation.items.some(i => i.selectedSize?.includes('Group Buy')) && (
              <div className="p-4 bg-gradient-to-r from-orange-50/50 to-rose-50/50 rounded-2xl border border-orange-100 text-left space-y-2">
                <div className="flex items-center gap-1.5 text-orange-600 font-bold text-xs">
                  <Users className="w-4 h-4" />
                  <span>Pinduoduo Team Formed!</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Your purchase was executed under group buy pricing. Since you joined an active group, this order has been fully finalized and forwarded directly to the manufacturer!
                </p>
                <div className="pt-1.5 flex items-center justify-between border-t border-slate-100 mt-1.5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Share invite code</span>
                  <button 
                    onClick={() => copyGroupLink(currentConfirmation.orderId, currentConfirmation.items[0].product.id)}
                    className="py-1 px-2.5 bg-orange-600 text-white hover:bg-orange-700 rounded text-[10px] font-bold flex items-center gap-1 transition-all"
                  >
                    <Share2 className="w-3 h-3" />
                    {copiedGroupLink ? 'Copied!' : 'Copy Invite Link'}
                  </button>
                </div>
              </div>
            )}

            {/* Payment & Shipping Summary Receipt */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left space-y-2.5 text-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Receipt & Delivery Details</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-600">
                <div>
                  <span className="text-[10px] text-slate-400 block">Deliver To:</span>
                  <span className="font-semibold text-slate-800">{currentConfirmation.details.fullName}</span>
                  <span className="block text-slate-500 text-[10px] truncate">{currentConfirmation.details.address}, {currentConfirmation.details.city}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Payment Method:</span>
                  <div className="flex items-center gap-1.5 mt-0.5 font-semibold text-slate-800">
                    {currentConfirmation.details.paymentMethod === 'mastercard' && (
                      <>
                        <CreditCard className="w-4 h-4 text-orange-500 shrink-0" />
                        <span className="truncate">Mastercard (•••• {currentConfirmation.details.paymentDetails?.cardLast4 || '4319'})</span>
                      </>
                    )}
                    {currentConfirmation.details.paymentMethod === 'bank' && (
                      <>
                        <Building className="w-4 h-4 text-slate-600 shrink-0" />
                        <span className="truncate">{currentConfirmation.details.paymentDetails?.bankAccountMasked || 'Direct Bank Account'}</span>
                      </>
                    )}
                    {currentConfirmation.details.paymentMethod === 'paypal' && (
                      <>
                        <span className="font-serif italic font-extrabold text-blue-600 text-xs">PayPal</span>
                        <span className="truncate">({currentConfirmation.details.paymentDetails?.paypalEmail || 'PayPal Account'})</span>
                      </>
                    )}
                    {currentConfirmation.details.paymentMethod === 'mobile_money' && (
                      <>
                        <Smartphone className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="truncate">
                          {currentConfirmation.details.paymentDetails?.momoProvider || 'Mobile Money'}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Shipping Carrier:</span>
                  <div className="flex items-center gap-1.5 mt-0.5 font-semibold text-slate-800">
                    <Truck className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{getShippingLabel(currentConfirmation.details.shippingMethod)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AliExpress Real-Time API payload sync visual debugger */}
            <div className="border border-slate-800 rounded-2xl bg-slate-950 text-slate-100 text-left p-4 space-y-3 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">AliExpress REST API Response</span>
                </div>
                {isAliExpressLoading ? (
                  <span className="text-[10px] bg-amber-950 text-amber-400 border border-amber-900 px-2 py-0.5 rounded animate-pulse">Syncing Payload...</span>
                ) : aliExpressDebug?.success ? (
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-900 px-2 py-0.5 rounded">API SYNC SUCCESS</span>
                ) : (
                  <span className="text-[10px] bg-red-950 text-red-400 border border-red-900 px-2 py-0.5 rounded">API SYNC FAIL</span>
                )}
              </div>

              {isAliExpressLoading ? (
                <div className="py-8 text-center space-y-2 text-slate-400">
                  <Clock className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
                  <p className="text-[11px] font-mono">Running secure MD5 hashing signature & sending payload to api.taobao.com...</p>
                </div>
              ) : aliExpressDebug ? (
                <div className="space-y-2.5 font-mono text-[11px]">
                  
                  {/* Status specs */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400">
                    <div>
                      <span className="text-slate-500 block">Gateway Endpoint:</span>
                      <span className="text-slate-200 truncate block">{aliExpressDebug.apiEndpointUsed}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Integration Mode:</span>
                      <span className={`font-bold block ${aliExpressDebug.isSimulated ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {aliExpressDebug.isSimulated ? 'Simulated Sandbox' : 'Live API Account'}
                      </span>
                    </div>
                  </div>

                  {aliExpressDebug.success ? (
                    <>
                      {/* Success block */}
                      <div className="p-2 bg-emerald-950/40 border border-emerald-900 rounded text-[10px] text-emerald-300">
                        <strong>SUCCESS:</strong> AliExpress Dropshipping order created! Supplier Order IDs: 
                        <span className="text-white ml-1 font-bold">{aliExpressDebug.orderIds?.join(', ')}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Error block */}
                      <div className="p-2 bg-red-950/40 border border-red-900 rounded text-[10px] text-red-300">
                        <strong>SYNC REJECTED:</strong> {aliExpressDebug.errorMessage}
                      </div>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        This is normal in sandbox environment. If you want to connect your actual AliExpress account, obtain credentials from AliExpress Open Platform and specify them in your Secrets console.
                      </p>
                    </>
                  )}

                  {/* Generated Sign string */}
                  <div className="space-y-1">
                    <span className="text-slate-500 text-[10px] block">Computed Signature Base (Before MD5):</span>
                    <pre className="p-1.5 bg-slate-900 rounded text-[10px] text-slate-400 overflow-x-auto max-h-20 scrollbar-none whitespace-pre-wrap break-all">
                      {aliExpressDebug.signatureBase || 'Computed signature: ' + aliExpressDebug.requestPayload?.sign}
                    </pre>
                  </div>

                  {/* Complete Payload */}
                  <div className="space-y-1">
                    <span className="text-slate-500 text-[10px] block">Forwarded API JSON:</span>
                    <pre className="p-1.5 bg-slate-900 rounded text-[10px] text-slate-400 overflow-x-auto max-h-32 scrollbar-none">
                      {JSON.stringify(aliExpressDebug.requestPayload, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-slate-500">No telemetry payload available.</p>
              )}
            </div>

            {/* Navigation footer */}
            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setCheckoutStep('browse')}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-all"
              >
                Back to Shopping
              </button>
              <button
                onClick={() => setIsSandboxOpen(true)}
                className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1"
              >
                <Terminal className="w-3.5 h-3.5" />
                Inspect Captured Orders
              </button>
            </div>

          </div>

        </main>
      )}

      {/* 7. DYNAMIC SLIDING DIALOG DETAIL MODAL */}
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct}
          onClose={() => {
            setSelectedProduct(null);
            setCurrentGroupBuyContext({ isActive: false, isCreator: false });
          }}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* 8. SLIDING CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col justify-between animate-slide-in">
            
            {/* Cart Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2 text-slate-900">
                <ShoppingCart className="w-5 h-5 text-orange-500" />
                <h3 className="font-extrabold text-base tracking-tight">Shopping Cart</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-1 hover:bg-slate-200 text-slate-400 hover:text-slate-800 rounded-full transition-colors"
                aria-label="Close Shopping Cart"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Cart Items list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm font-medium">Your shopping cart is currently empty.</p>
                  <p className="text-xs text-slate-400 mt-1">Explore our catalog and start/join a team to save 25%!</p>
                </div>
              ) : (
                cart.map((item, index) => {
                  return (
                    <div 
                      key={index} 
                      className="p-3 bg-white border border-slate-200 rounded-xl flex gap-3 shadow-sm hover:border-slate-300 transition-all relative"
                    >
                      <div className="w-16 h-16 rounded-lg bg-slate-50 overflow-hidden shrink-0">
                        <img src={item.product.imageUrl} alt={item.product.title} className="w-full h-full object-cover" />
                      </div>

                      <div className="flex-1 truncate space-y-1">
                        <h4 className="font-bold text-xs text-slate-900 truncate leading-snug">{item.product.title}</h4>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                          <span>Color: <strong className="text-slate-700">{item.selectedColor}</strong></span>
                        </div>
                        
                        {item.selectedSize?.includes('Group Buy') ? (
                          <div className="inline-flex items-center gap-1 bg-orange-50 text-orange-600 font-extrabold text-[9px] px-1.5 py-0.2 rounded">
                            <Users className="w-2.5 h-2.5" />
                            <span>Pinduoduo Team Buying Mode</span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400">Spec: {item.selectedSize}</span>
                        )}

                        <div className="flex items-center justify-between pt-1">
                          {/* Price */}
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-bold text-sm text-orange-600">${item.product.price.toFixed(2)}</span>
                            {item.product.originalPrice > item.product.price && (
                              <span className="text-[10px] text-slate-400 line-through">${item.product.originalPrice.toFixed(2)}</span>
                            )}
                          </div>

                          {/* Quantity control */}
                          <div className="flex items-center border border-slate-200 rounded overflow-hidden bg-slate-50 shadow-inner">
                            <button 
                              onClick={() => handleUpdateCartQuantity(index, -1)}
                              className="p-1 hover:bg-slate-150 text-slate-500"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-slate-700">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateCartQuantity(index, 1)}
                              className="p-1 hover:bg-slate-150 text-slate-500"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                      </div>

                      {/* Remove button */}
                      <button 
                        onClick={() => handleRemoveCartItem(index)}
                        className="absolute top-2 right-2 text-slate-300 hover:text-red-500 p-1"
                        title="Remove product"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-4">
              
              {/* Total calculations */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500 font-semibold">
                  <span>Subtotal Amount:</span>
                  <span>${cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 font-semibold">
                  <span>Shipping:</span>
                  <span className="text-emerald-600">FREE Standard Delivery</span>
                </div>

                {cart.some(i => i.selectedSize?.includes('Group Buy')) && (
                  <div className="flex justify-between text-orange-600 font-bold bg-orange-100/30 p-2 rounded">
                    <span>Team Savings:</span>
                    <span>-${cart.reduce((sav, item) => sav + ((item.product.price / 0.75 * 0.25) * item.quantity), 0).toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-950 font-extrabold text-sm pt-2 border-t border-slate-200">
                  <span>Total Due:</span>
                  <span>${cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <div className="space-y-2">
                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutStep('checkout');
                  }}
                  disabled={cart.length === 0}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition-all shadow-md shadow-orange-100 active:scale-95"
                >
                  <span>Proceed to Address & Pay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2 bg-transparent hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-all"
                >
                  Continue Browsing
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* 9. REAL-TIME INTEGRATION TERMINAL SANDBOX */}
      <SandboxConsole 
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        orderHistory={orderHistory}
        onFulfillSimulated={handleFulfillSimulated}
        markupPercentage={markupPercentage}
        onMarkupPercentageChange={setMarkupPercentage}
        products={productsWithMarkup}
      />

      {/* 10. CLEAN PAGE FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-xs text-slate-400 font-sans mt-16">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-600">DropCart AliExpress Social Dropshipping Storefront Demo</p>
          <p className="max-w-md mx-auto leading-relaxed">
            All merchant components are configured for instant live credentials. Connect your Stripe gateway and your AliExpress API keys to initiate actual transactions!
          </p>
          <div className="pt-2 flex items-center justify-center gap-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">
            <span className="hover:text-orange-500 cursor-pointer text-slate-500" onClick={() => setIsSandboxOpen(true)}>1. Payment Setup</span>
            <span>•</span>
            <span className="hover:text-orange-500 cursor-pointer text-slate-500" onClick={() => setIsSandboxOpen(true)}>2. Supplier Setup</span>
            <span>•</span>
            <span className="hover:text-orange-500 cursor-pointer text-slate-500" onClick={() => setIsSandboxOpen(true)}>3. API Hashing Specs</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
