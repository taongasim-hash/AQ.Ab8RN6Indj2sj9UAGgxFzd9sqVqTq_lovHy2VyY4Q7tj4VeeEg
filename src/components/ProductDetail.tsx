import React, { useState } from 'react';
import { X, Star, Truck, ShieldCheck, Heart, ShoppingBag, Plus, Minus, ThumbsUp, AlertCircle } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
}

export default function ProductDetail({ product, onClose, onAddToCart }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>('Default');
  const [selectedSize, setSelectedSize] = useState<string>('Standard');
  const [liked, setLiked] = useState(false);

  const percentOff = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  // Mock colors & sizes for realistic choices
  const colors = ['Midnight Obsidian', 'Sterling Silver', 'Satin Amber'];
  const sizes = ['Standard Fit', 'Pro Max Edition'];

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const handleIncrease = () => {
    if (quantity < product.stock) setQuantity(prev => prev + 1);
  };

  // Stock percentage for "selling fast" bar
  const stockPercentage = Math.max(15, Math.min(90, Math.round((product.stock / 50) * 100)));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 font-sans">
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[92vh] animate-scale-in border border-slate-200"
        onClick={(e) => e.stopPropagation()}
        id={`product-detail-${product.id}`}
      >
        
        {/* Left: Product Media Gallery */}
        <div className="w-full md:w-1/2 bg-slate-50 p-4 md:p-6 flex flex-col justify-center relative border-b md:border-b-0 md:border-r border-slate-200 overflow-y-auto max-h-[40vh] md:max-h-full">
          {/* Back/Close button for mobile */}
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 p-1.5 bg-white/85 hover:bg-white text-slate-800 rounded-full shadow-md z-10 md:hidden border border-slate-200"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="aspect-square w-full rounded-xl overflow-hidden relative shadow-sm border border-slate-200">
            <img 
              src={product.imageUrl} 
              alt={product.title} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {percentOff > 0 && (
              <span className="absolute top-3 right-3 bg-orange-600 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow-md">
                SAVE {percentOff}%
              </span>
            )}
          </div>

          {/* Mini benefits cards */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200">
              <Truck className="w-4 h-4 text-orange-500 shrink-0" />
              <div>
                <span className="font-semibold block text-slate-800">Tracked Shipping</span>
                <span>Fully insured delivery</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <div>
                <span className="font-semibold block text-slate-800">{product.buyerProtectionDays}d Protection</span>
                <span>Full refund guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Product Customization & Checkout Specs */}
        <div className="w-full md:w-1/2 p-5 md:p-8 overflow-y-auto max-h-[52vh] md:max-h-[92vh] flex flex-col justify-between">
          <div className="space-y-5">
            {/* Header / Breadcrumb & Close button */}
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-semibold tracking-wider text-orange-600 uppercase">
                {product.category}
              </span>
              <button 
                onClick={onClose}
                className="hidden md:flex p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-800 rounded-full transition-colors"
                aria-label="Close details"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Title & Brand */}
            <div className="space-y-1.5">
              <h2 className="text-slate-900 text-lg md:text-xl font-bold leading-snug">
                {product.title}
              </h2>
              
              <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
                <div className="flex items-center text-orange-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold text-slate-700 ml-1">{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-slate-300">|</span>
                <span className="underline hover:text-orange-500 cursor-pointer">{product.reviewsCount} Buyer Reviews</span>
                <span className="text-slate-300">|</span>
                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-medium">{product.soldCount.toLocaleString()}+ Sold</span>
              </div>
            </div>

            {/* Pricing Tag */}
            <div className="p-3 bg-orange-50/50 rounded-xl border border-orange-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-orange-600 font-semibold block uppercase tracking-wide">Limited Deal Promo</span>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-orange-600 font-extrabold text-2xl">${product.price.toFixed(2)}</span>
                  <span className="text-slate-400 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
                </div>
              </div>
              <div className="bg-orange-600 text-white font-bold text-xs py-1 px-2.5 rounded-lg text-center">
                Flash Discount
              </div>
            </div>

            {/* URGENCIES: "Selling Fast" FOMO Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-orange-600 font-semibold">
                <span className="flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 animate-bounce" />
                  Selling fast! Only {product.stock} items left.
                </span>
                <span>{stockPercentage}% claimed</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-rose-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${stockPercentage}%` }}
                />
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-xs leading-relaxed">
              {product.description}
            </p>

            {/* SOURCING DETAILS */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Verified Supplier Sync</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 font-extrabold px-2 py-0.5 rounded-md flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  100% Verified
                </span>
              </div>
              
              <div className="flex items-start gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center font-bold text-orange-600 text-sm shrink-0 uppercase">
                  {product.sourcePlatform[0]}
                </div>
                <div className="flex-1 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-800">{product.verifiedSupplierName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 flex-wrap">
                    <span>Platform: <strong className="text-slate-700">{product.sourcePlatform}</strong></span>
                    <span>•</span>
                    <span>Est: <strong className="text-slate-700">{product.supplierYears} Years</strong></span>
                    <span>•</span>
                    <span>Rating: <strong className="text-emerald-600">★ {product.supplierRating.toFixed(1)}/5.0</strong></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Customizer Dropdowns */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Color Variant</label>
                <select 
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg py-1.5 px-2 bg-white text-slate-700 outline-none focus:border-orange-500"
                >
                  {colors.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Select Size / Model</label>
                <select 
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg py-1.5 px-2 bg-white text-slate-700 outline-none focus:border-orange-500"
                >
                  {sizes.map((s, i) => (
                    <option key={i} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quantity adjustment */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Quantity</span>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 shadow-inner">
                <button 
                  onClick={handleDecrease}
                  className="p-1.5 hover:bg-slate-150 text-slate-600 active:bg-slate-200 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-bold text-slate-800">{quantity}</span>
                <button 
                  onClick={handleIncrease}
                  className="p-1.5 hover:bg-slate-150 text-slate-600 active:bg-slate-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Specifications Details */}
            <div className="border-t border-slate-200 pt-4 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Product Specifications</span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between border-b border-slate-100 py-1 flex-col">
                    <span className="text-slate-400 text-[10px] font-medium">{key}</span>
                    <span className="text-slate-800 font-medium truncate">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features list */}
            <div className="border-t border-slate-200 pt-4 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Key Highlights</span>
              <ul className="text-xs text-slate-600 space-y-1.5 pl-1">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ThumbsUp className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Footer */}
          <div className="border-t border-slate-200 pt-6 mt-6 flex gap-3">
            <button 
              onClick={() => {
                onAddToCart(product, quantity, selectedColor, selectedSize);
                onClose();
              }}
              className="flex-1 py-3 px-5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:shadow-orange-200 shadow-orange-100 transition-all active:scale-95"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              Add To Cart (${(product.price * quantity).toFixed(2)})
            </button>
            <button
              onClick={() => setLiked(!liked)}
              className={`p-3 border rounded-xl transition-colors ${
                liked 
                  ? 'border-orange-200 bg-orange-50 text-orange-600' 
                  : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
              }`}
              title="Add to wishlist"
            >
              <Heart className={`w-4.5 h-4.5 ${liked ? 'fill-current' : ''}`} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
