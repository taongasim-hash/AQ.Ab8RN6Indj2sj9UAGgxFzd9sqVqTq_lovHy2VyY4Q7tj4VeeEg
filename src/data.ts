import { Product } from './types';

export const CATEGORIES = [
  'All',
  'Tech & Gadgets',
  'Home & Living',
  'Fashion & Wearables',
  'Health & Beauty'
];

export const DEMO_PRODUCTS: Product[] = [
  // --- TECH & GADGETS ---
  {
    id: 'tech-1',
    title: 'AuraSound Active ANC Wireless Earbuds',
    description: 'Experience pure acoustic bliss with Hybrid Active Noise Cancellation, Bluetooth 5.3, and up to 40 hours of combined playtime with the wireless charging case.',
    price: 24.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviewsCount: 1240,
    soldCount: 8430,
    stock: 24,
    category: 'Tech & Gadgets',
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 15,
    specifications: {
      'Bluetooth Version': 'v5.3',
      'Battery Life': '8h (Earbuds) + 32h (Case)',
      'Waterproof Rating': 'IPX7',
      'Charging Port': 'USB Type-C',
      'Noise Cancelling': 'Hybrid ANC up to 38dB'
    },
    features: [
      'Smart Touch Controls & Low-Latency Gaming Mode',
      'Ergonomic Comfort-Fit Design with 3 Ear-Tip Sizes',
      'Dual-Mic Environmental Noise Cancellation for Crystal Clear Calls',
      'Qi-Certified Wireless Charging Case'
    ],
    sourcePlatform: 'Pinduoduo',
    verifiedSupplierName: 'Shenzhen Gaochuang Intelligent Technology Ltd.',
    supplierRating: 4.9,
    supplierYears: 5
  },
  {
    id: 'tech-2',
    title: 'PulseFit Pro Smart Waterproof Health Tracker',
    description: 'Monitor your life in high definition. Features real-time heart rate monitoring, blood oxygen sensing, sleep analytics, and 24 sport tracking modes on a vivid AMOLED display.',
    price: 34.99,
    originalPrice: 89.99,
    rating: 4.7,
    reviewsCount: 852,
    soldCount: 5210,
    stock: 12,
    category: 'Tech & Gadgets',
    imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=80',
    shippingTime: '7-10 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 10,
    specifications: {
      'Screen Size': '1.43" AMOLED Always-on Display',
      'Battery Capacity': '280mAh (Up to 14 days standby)',
      'Water Resistance': '5ATM Professional Waterproof',
      'Compatibility': 'iOS 9.0+ / Android 6.0+',
      'Sensors': 'Optical heart rate, SpO2 tracker, Accelerometer'
    },
    features: [
      'Continuous 24/7 Heart Rate and Sleep Quality Scoring',
      'Receive Notifications for Calls, Texts, and App Alerts',
      'Interchangeable Skin-Friendly Silicone Bands',
      'Remote Camera Control & Music Playback Actions'
    ],
    sourcePlatform: 'Taobao',
    verifiedSupplierName: 'Guangzhou Sanyuan Digital Hardware Factory',
    supplierRating: 4.8,
    supplierYears: 4
  },
  {
    id: 'tech-3',
    title: 'LuminaCast 4K Ultra-Portable Mini Projector',
    description: 'Transform any blank wall into a 120-inch home theater screen. Built-in Android smart OS lets you stream Netflix, YouTube, and prime video directly without a laptop.',
    price: 89.99,
    originalPrice: 199.99,
    rating: 4.9,
    reviewsCount: 412,
    soldCount: 1890,
    stock: 8,
    category: 'Tech & Gadgets',
    imageUrl: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&auto=format&fit=crop&q=80',
    shippingTime: '9-14 days',
    shippingPrice: 2.99,
    buyerProtectionDays: 90,
    sellingFastLimit: 5,
    specifications: {
      'Native Resolution': '1920x1080p (Supports 4K decoding)',
      'Brightness': '4500 Lumens / 250 ANSI',
      'Contrast Ratio': '3000:1',
      'Projection Distance': '1.2m to 4.5m',
      'Wireless Connectivity': 'Dual-Band Wi-Fi 5G & Bluetooth 5.0'
    },
    features: [
      '±45° Auto Keystone Correction & Manual Focus',
      'Built-In HIFI Surround-Sound Stereo Speakers',
      'Multi-device Mirroring (Airplay / Miracast)',
      'Ultra-quiet Dual Fan Cooling Mechanism'
    ],
    sourcePlatform: 'JD.com',
    verifiedSupplierName: 'Yiwu Smart Light Import & Export Corp.',
    supplierRating: 4.9,
    supplierYears: 8
  },
  {
    id: 'tech-4',
    title: 'KeebForge RGB Mechanical Hotswap Keyboard',
    description: 'Level up your workstation with this compact 75% hot-swappable keyboard. Featuring pre-lubed linear yellow switches, sound-dampening foam, and full dynamic RGB backlighting.',
    price: 44.99,
    originalPrice: 99.99,
    rating: 4.6,
    reviewsCount: 630,
    soldCount: 3120,
    stock: 19,
    category: 'Tech & Gadgets',
    imageUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 12,
    specifications: {
      'Layout': '75% Compact (82 Keys)',
      'Switch Type': 'Hotswappable Linear Yellow (Pre-lubricated)',
      'Connection Modes': 'Type-C Wired / 2.4G Wireless / Bluetooth 5.1',
      'Keycap Material': 'Double-Shot PBT OEM Profile',
      'Battery Capacity': '3000mAh Rechargeable'
    },
    features: [
      'Full-Key Hot Swappability (Compatible with 3/5-pin switches)',
      'Acoustic Multi-Layer EVA Sound Dampening Foam',
      'Customizable Software for Macro Remapping & RGB Effects',
      'Sturdy Aluminum Top Plate for Zero Flex'
    ],
    sourcePlatform: '1688',
    verifiedSupplierName: 'Dongguan Shengjia Mold & Keyboard OEM Factory',
    supplierRating: 4.7,
    supplierYears: 10
  },

  // --- HOME & LIVING ---
  {
    id: 'home-1',
    title: 'NomadBrew Portable Espresso Maker',
    description: 'A barista in your backpack. Produce authentic, rich espresso with a dense crema layer anywhere. Compatible with both ground coffee and Nespresso capsule pods.',
    price: 39.99,
    originalPrice: 79.99,
    rating: 4.8,
    reviewsCount: 388,
    soldCount: 2200,
    stock: 15,
    category: 'Home & Living',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80',
    shippingTime: '7-11 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 8,
    specifications: {
      'Pump Pressure': '18 Bar Steady Pressure',
      'Water Tank Capacity': '80ml',
      'Power Source': 'USB Rechargeable Li-battery',
      'Heating Speed': 'Self-heating in 3-4 minutes (hot water mode is instant)',
      'Weight': '580g lightweight design'
    },
    features: [
      'Powerful 18-bar high-pressure extraction for proper coffee extraction',
      'Simple One-Button System & Intelligent Heating Control',
      'Easy to Clean: Detachable components rinse in seconds',
      'Travel Protective Hardcase Accessory Included'
    ],
    sourcePlatform: 'Alibaba',
    verifiedSupplierName: 'Zhejiang HomeBarista Kitchenware Co., Ltd.',
    supplierRating: 4.9,
    supplierYears: 12
  },
  {
    id: 'home-2',
    title: 'Solara Aura Sunset Ambient Projection Lamp',
    description: 'Bathe your bedroom in warm, golden hours whenever you wish. Perfect for photography, dynamic video content, or setting a relaxing, therapeutic bedtime atmosphere.',
    price: 12.99,
    originalPrice: 29.99,
    rating: 4.5,
    reviewsCount: 1402,
    soldCount: 11450,
    stock: 42,
    category: 'Home & Living',
    imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=500&auto=format&fit=crop&q=80',
    shippingTime: '10-15 days',
    shippingPrice: 0,
    buyerProtectionDays: 60,
    sellingFastLimit: 25,
    specifications: {
      'Rotation Angle': '180° Swivel Head',
      'Light Effects': '16 Color modes with Remote Control',
      'Cable Length': '1.5m USB Cable with switch',
      'Materials': 'Premium Anodized Aluminum & Thick Glass Optic lens',
      'Light Source': 'Energy-saving COB LED chip'
    },
    features: [
      'Includes Wireless Controller for Brightness & Transition Fades',
      'Sturdy Base with anti-slip silicone pads to prevent tilting',
      'Low thermal emission remains cold and safe to touch',
      'Instant aesthetic enhancement for studio backgrounds'
    ],
    sourcePlatform: 'Pinduoduo',
    verifiedSupplierName: 'Zhongshan LightValley Lighting Factory',
    supplierRating: 4.6,
    supplierYears: 3
  },
  {
    id: 'home-3',
    title: 'H2O Whispers Ceramic Ultrasonic Humidifier',
    description: 'Keep your indoor air moisturized and lightly scented. Featuring premium textured ceramic construction, dynamic waterless auto-shutoff, and ultra-quiet operation.',
    price: 19.99,
    originalPrice: 39.99,
    rating: 4.6,
    reviewsCount: 512,
    soldCount: 3910,
    stock: 14,
    category: 'Home & Living',
    imageUrl: 'https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 9,
    specifications: {
      'Tank Volume': '200ml',
      'Aerosol Output': '25-35ml/hour',
      'Coverage Area': 'Up to 25 sq meters',
      'Timer Modes': 'Continuous / 1 Hour / 3 Hours / 8 Hours',
      'Safety': 'Auto-Shutoff when dry'
    },
    features: [
      'Doubles as an aroma diffuser for premium natural essential oils',
      'Sleek ceramic cover looks beautiful next to home decor',
      'Whisper-quiet acoustic design emits under 20dB of sound',
      'Soft amber glow nightlight with pulsing mode'
    ],
    sourcePlatform: 'Taobao',
    verifiedSupplierName: 'Foshan GreenAir Environmental Technology Ltd.',
    supplierRating: 4.7,
    supplierYears: 5
  },
  {
    id: 'home-4',
    title: 'TimberGlow Magnetic Smart Wooden Wall Sconce',
    description: 'An elegant minimalist light. Base sticks to walls with non-destructive adhesive; wooden bar snaps magnetically and acts as an emergency hand torch when detached.',
    price: 16.99,
    originalPrice: 34.99,
    rating: 4.7,
    reviewsCount: 720,
    soldCount: 4890,
    stock: 18,
    category: 'Home & Living',
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 12,
    specifications: {
      'Material': 'Natural American Walnut wood / Premium PMMA glass',
      'Light Temp': '3000K warm comforting glow',
      'Battery Capacity': '500mAh Lithium Rechargeable',
      'Motion Sensor Range': '120° Field / Up to 4 meters range',
      'Sensor Delays': 'Turns off after 15 seconds without motion'
    },
    features: [
      'Dual sensing modes: Continuous Always-On or Smart Motion-Activation',
      '360° Rotational Magnetic sphere joint lets you angle the light beam',
      'No wiring or drilling required; clean peel-and-stick backing',
      'Fully cordless and recharges with any micro-USB cord'
    ],
    sourcePlatform: 'JD.com',
    verifiedSupplierName: 'Hangzhou MuJi Wooden Home Goods Inc.',
    supplierRating: 4.9,
    supplierYears: 6
  },

  // --- FASHION & WEARABLES ---
  {
    id: 'fashion-1',
    title: 'AeroShade Retro Polarized Acetate Sunglasses',
    description: 'Timeless retro-classic styling crafted with robust hand-polished acetate frames. Highly protective polarized lenses block harmful ultraviolet rays and prevent glares.',
    price: 14.99,
    originalPrice: 39.99,
    rating: 4.8,
    reviewsCount: 1680,
    soldCount: 12400,
    stock: 50,
    category: 'Fashion & Wearables',
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=80',
    shippingTime: '9-14 days',
    shippingPrice: 0,
    buyerProtectionDays: 60,
    sellingFastLimit: 30,
    specifications: {
      'UV Protection': 'UV400 Certified (100% UVA & UVB block)',
      'Lens Technology': 'Triacetate Cellulose (TAC) Polarized',
      'Frame Material': 'Hypoallergenic Organic Acetate',
      'Hinge Type': 'Reinforced Triple-barrel Metal Hinges',
      'Total Width': '145mm standard comfortable fit'
    },
    features: [
      'Impact-resistant and scratch-shielded hard-coated lenses',
      'Reduces visual fatigue and reflections off wet roads, snow, and water',
      'Unisex classic frame shape compliments all facial structures',
      'Includes premium microfiber cloth and vegan leather case'
    ],
    sourcePlatform: '1688',
    verifiedSupplierName: 'Wenzhou Baolai Eyewear Manufacturing Ltd.',
    supplierRating: 4.8,
    supplierYears: 9
  },
  {
    id: 'fashion-2',
    title: 'Vanguard RFID-Blocking Slim Aluminum Wallet',
    description: 'Ditch the pocket bulge. This ultra-slim metal wallet securely expands to hold up to 12 cards while shielding you against unauthorized RFID scanning.',
    price: 11.99,
    originalPrice: 29.99,
    rating: 4.6,
    reviewsCount: 945,
    soldCount: 7200,
    stock: 16,
    category: 'Fashion & Wearables',
    imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&auto=format&fit=crop&q=80',
    shippingTime: '7-11 days',
    shippingPrice: 0,
    buyerProtectionDays: 60,
    sellingFastLimit: 8,
    specifications: {
      'Material': 'Aviation-Grade T6061 Aluminum',
      'Capacity': '1 to 12 cards + cash',
      'Clip Type': 'Spring-steel Money Clip & Elastic band',
      'Shielding Frequency': '13.56MHz security blocking',
      'Thickness': 'Just 6mm when empty'
    },
    features: [
      'Ergonomic C-shaped thumb cut-out for quick card retrieval',
      'Highly rugged construction resists drops, scratches, and bending',
      'Extremely lightweight: weighs less than 60 grams',
      'Keeps your front pockets flat and perfectly comfortable'
    ],
    sourcePlatform: 'Alibaba',
    verifiedSupplierName: 'Shenzhen Shijin Leather & Metal Products Factory',
    supplierRating: 4.7,
    supplierYears: 7
  },
  {
    id: 'fashion-3',
    title: 'DryPack IPX6 Waterproof Sports Backpack',
    description: 'Designed for the modern adventurer. Features highly water-repellent nylon weave, dedicated shock-absorbing 15.6" laptop slot, and convenient smart luggage strap.',
    price: 28.99,
    originalPrice: 64.99,
    rating: 4.7,
    reviewsCount: 310,
    soldCount: 1950,
    stock: 11,
    category: 'Fashion & Wearables',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-13 days',
    shippingPrice: 1.99,
    buyerProtectionDays: 75,
    sellingFastLimit: 5,
    specifications: {
      'Volume Capacity': '28 Liters expanded capacity',
      'Material': 'High-density Oxford Nylon with TPU film coat',
      'Laptop Pocket': 'Fits up to 15.6" padded notebook',
      'Zippers': 'Waterproof sealed SBS metal zippers',
      'Back Panel': 'Multi-panel breathable honey-comb mesh'
    },
    features: [
      'Anti-Theft hidden passport pocket nested in lower back panel',
      'External integrated USB port pass-through for charging',
      'Stretchy dual side pockets hold sports water bottles or umbrellas',
      'Padded S-curve ergonomic shoulder straps distribute load'
    ],
    sourcePlatform: 'Taobao',
    verifiedSupplierName: 'Quanzhou Jinfeng Outdoor Gear Co., Ltd.',
    supplierRating: 4.8,
    supplierYears: 5
  },
  {
    id: 'fashion-4',
    title: 'Classic Unisex Retro Corduroy Cap',
    description: 'Complete your casual look. This vintage-inspired 6-panel corduroy cap features premium textured cotton ribbing and an adjustable brass metal strap slider.',
    price: 9.99,
    originalPrice: 24.99,
    rating: 4.5,
    reviewsCount: 420,
    soldCount: 3880,
    stock: 22,
    category: 'Fashion & Wearables',
    imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&auto=format&fit=crop&q=80',
    shippingTime: '10-15 days',
    shippingPrice: 0,
    buyerProtectionDays: 60,
    sellingFastLimit: 14,
    specifications: {
      'Fabric': '100% Premium Cotton Corduroy',
      'Structure': 'Soft unstructured 6-panel low profile',
      'Closure': 'Self-fabric belt strap with brass buckle',
      'Circumference': '54-60cm (Fully adjustable)',
      'Brim Style': 'Pre-curved sun-blocking visor'
    },
    features: [
      'Breathable embroidered brass metal grommets for ventilation',
      'Incredibly soft cotton sweatband lines the inner rim',
      'Rich deep colorways look better as they acquire retro wear',
      'Machine washable and holds its shape perfectly'
    ],
    sourcePlatform: 'Pinduoduo',
    verifiedSupplierName: 'Guangzhou Headwear Accessories Craft Factory',
    supplierRating: 4.5,
    supplierYears: 4
  },

  // --- HEALTH & BEAUTY ---
  {
    id: 'health-1',
    title: 'RecoveRx Deep-Tissue Percussion Massage Gun',
    description: 'Blast away muscle soreness in minutes. Operates at up to 3200 RPM with deep 12mm amplitudes to break lactic acid and speed up gym post-workout recoveries.',
    price: 29.99,
    originalPrice: 79.99,
    rating: 4.8,
    reviewsCount: 890,
    soldCount: 4320,
    stock: 14,
    category: 'Health & Beauty',
    imageUrl: 'https://images.unsplash.com/photo-1607962837359-5e7e89f866ad?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 6,
    specifications: {
      'Speed Levels': '30 adjustable speed increments',
      'Motor': 'Brushless 24V silent-torque motor',
      'Massage Heads': '6 customized shapes for various muscles',
      'Battery Life': 'Built-in 2500mAh (Up to 6 hours continuous)',
      'Sound Level': 'Super quiet under 45 decibels'
    },
    features: [
      'Interactive LCD Touchscreen displays speeds and remaining power',
      'Anti-slip ergonomic handle with comfortable sweat-resistant grip',
      'Smart Auto-Off timer turns motor off after 10m to prevent strain',
      'Includes premium zippered protective carrying case'
    ],
    sourcePlatform: 'Alibaba',
    verifiedSupplierName: 'Zhejiang SuperFit Sports Equipment Ltd.',
    supplierRating: 4.9,
    supplierYears: 8
  },
  {
    id: 'health-2',
    title: 'DentiSonic Electric Smart Toothbrush',
    description: 'Experience professional-level whitening. Utilizing sonic micro-vibrations to blast plaque, featuring 5 smart modes, and an automatic quadrant timer.',
    price: 18.99,
    originalPrice: 49.99,
    rating: 4.7,
    reviewsCount: 1102,
    soldCount: 9400,
    stock: 25,
    category: 'Health & Beauty',
    imageUrl: 'https://images.unsplash.com/photo-1559591937-e852da83c79d?w=500&auto=format&fit=crop&q=80',
    shippingTime: '7-11 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 12,
    specifications: {
      'Vibration Speed': 'Up to 42,000 micro-strokes/minute',
      'Brushing Modes': 'Clean, White, Polish, Sensitive, Gum Care',
      'Waterproof': 'IPX7 fully submersible waterproof',
      'Charging Time': 'Quick charge in 4 hours via USB magnetic dock',
      'Battery Power': 'Lasts up to 60 days on a single full charge'
    },
    features: [
      'Standard 2-minute auto-timer with 30-second pause reminders',
      'Premium DuPont food-grade nylon soft indicator bristles',
      'Fades color to notify you when it is time to replace brush heads',
      'Includes 4 replacement brush heads and hard travel case'
    ],
    sourcePlatform: '1688',
    verifiedSupplierName: 'Shenzhen OralCare Electronic Technology Factory',
    supplierRating: 4.8,
    supplierYears: 6
  },
  {
    id: 'health-3',
    title: 'TrimX Professional Cordless Hair Clippers',
    description: 'Get barbershop-quality trims at home. Zero-gapped T-blade allows for ultra-close outlines, dry shaving, styling artwork, and fading with zero pulls.',
    price: 15.99,
    originalPrice: 34.99,
    rating: 4.6,
    reviewsCount: 540,
    soldCount: 6100,
    stock: 13,
    category: 'Health & Beauty',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 8,
    specifications: {
      'Blade Material': 'Self-sharpening Titanium & Ceramic blades',
      'Battery Type': '1200mAh Heavy-duty Lithium-ion',
      'Working Time': '120 minutes continuous run-time',
      'Motor Speed': '7000 RPM high-speed rotary motor',
      'Comb Attachments': '4 limit combs (1.5mm, 2mm, 3mm, 4mm)'
    },
    features: [
      'Engraved metallic body with anti-slip premium textured handle',
      'R-shaped obtuse angle blade tips are completely skin-safe',
      'Simple one-button tail switch with clear LED power indicator',
      'Cordless design lets you cut hair or groom anywhere'
    ],
    sourcePlatform: 'JD.com',
    verifiedSupplierName: 'Guangzhou BarberTools Appliance Corp.',
    supplierRating: 4.6,
    supplierYears: 5
  },
  {
    id: 'health-4',
    title: 'AuraScale Smart Bluetooth Body Composition Scale',
    description: 'Track your health journey accurately. Syncs 13 essential metrics including Body Fat, Muscle Mass, BMI, and water ratio to your phone instantly.',
    price: 22.99,
    originalPrice: 49.99,
    rating: 4.7,
    reviewsCount: 680,
    soldCount: 5120,
    stock: 17,
    category: 'Health & Beauty',
    imageUrl: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500&auto=format&fit=crop&q=80',
    shippingTime: '8-12 days',
    shippingPrice: 0,
    buyerProtectionDays: 75,
    sellingFastLimit: 11,
    specifications: {
      'Material': '6mm thick high-strength Tempered Glass',
      'Dimensions': '280 x 280 x 22 mm compact size',
      'Max Weight': '180kg / 400lbs dual-scale sensors',
      'Sensors': '4 high-precision G-shaped bio-impedance sensors',
      'Wireless': 'Bluetooth 4.0 Low Energy'
    },
    features: [
      'Syncs with Apple Health, Google Fit, and Fitbit apps seamlessly',
      'Supports unlimited profile creations for the whole family',
      'High-contrast invisible LED display turns on upon stepping',
      'Includes 3x AAA long-life backup batteries'
    ],
    sourcePlatform: 'Taobao',
    verifiedSupplierName: 'Ningbo Precision Scale Instruments Co., Ltd.',
    supplierRating: 4.8,
    supplierYears: 7
  }
];
