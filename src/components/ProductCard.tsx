import React from 'react';
import { Star, ShoppingCart, Eye, Truck, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
}

export default function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  const percentOff = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const getSourceBadgeStyle = (platform: string) => {
    switch (platform) {
      case 'Pinduoduo':
        return 'bg-red-50 text-red-700 border-red-100';
      case 'Taobao':
        return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'JD.com':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      case '1688':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Alibaba':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div 
      onClick={() => onViewDetails(product)}
      className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-orange-400 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between h-full relative"
      id={`product-card-${product.id}`}
    >
      {/* Badge & Image Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Promo % OFF Badge */}
        {percentOff > 0 && (
          <div className="absolute top-2.5 left-2.5 bg-orange-600 text-white font-bold text-[11px] px-2 py-0.5 rounded-full shadow-sm">
            {percentOff}% OFF
          </div>
        )}

        {/* Dynamic Category Tag */}
        <div className="absolute top-2.5 right-2.5 bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded-md font-medium backdrop-blur-sm">
          {product.category}
        </div>

        {/* Quick Actions (Appear on hover) */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="p-2 bg-white hover:bg-orange-50 text-slate-800 hover:text-orange-600 rounded-full shadow-md transition-all scale-90 group-hover:scale-100"
            title="View Details"
          >
            <Eye className="w-4.5 h-4.5" />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, e);
            }}
            className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-md transition-all scale-90 group-hover:scale-100"
            title="Add to Cart"
          >
            <ShoppingCart className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div className="space-y-1">
          {/* Supplier Info */}
          <div className="flex items-center gap-1.5 flex-wrap pb-1">
            <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md border ${getSourceBadgeStyle(product.sourcePlatform)}`}>
              {product.sourcePlatform}
            </span>
            <div className="flex items-center gap-0.5 text-[9px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-md">
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
              <span>Verified Supplier</span>
            </div>
          </div>

          {/* Title */}
          <h4 className="text-slate-800 text-sm font-medium line-clamp-2 leading-snug group-hover:text-orange-600 transition-colors">
            {product.title}
          </h4>

          {/* Star Rating & Sold Count */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="flex items-center text-orange-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold text-slate-700 ml-0.5">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-slate-300">|</span>
            <span>{product.soldCount.toLocaleString()}+ sold</span>
          </div>
        </div>

        {/* Pricing, Shipping & Cart Fast Add */}
        <div className="space-y-2 mt-auto pt-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-orange-600 font-bold text-lg">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-slate-400 line-through text-xs">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] text-emerald-600 font-medium">
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 shrink-0" />
              {product.shippingPrice === 0 ? 'Free Shipping' : `Shipping: $${product.shippingPrice.toFixed(2)}`}
            </span>
            <span className="text-slate-400 text-[10px]">{product.shippingTime}</span>
          </div>

          {/* Quick Buy Button for Mobile/Tap */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, e);
            }}
            className="w-full py-1.5 md:hidden text-center bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-700 hover:text-orange-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition-all"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
