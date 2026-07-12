import React from 'react';
import { AlertCircle, HelpCircle, Terminal, Sparkles, X } from 'lucide-react';

interface BannerDisclaimerProps {
  onOpenSandbox: () => void;
}

export default function BannerDisclaimer({ onOpenSandbox }: BannerDisclaimerProps) {
  return (
    <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white py-2 px-4 shadow-md font-sans text-xs flex flex-wrap items-center justify-between gap-2 transition-all relative z-40">
      <div className="flex items-center gap-2 mx-auto md:mx-0">
        <AlertCircle className="w-4 h-4 shrink-0 animate-pulse text-amber-100" />
        <span className="font-medium">
          <span className="font-bold uppercase tracking-wider bg-black/20 px-1.5 py-0.5 rounded text-[10px] mr-1.5">Sandbox Mode</span>
          DropCart storefront ready for live integration. Payments and suppliers are currently simulated.
        </span>
      </div>
      <div className="flex items-center gap-3 mx-auto md:mx-0">
        <button
          onClick={onOpenSandbox}
          className="flex items-center gap-1 bg-white text-orange-700 hover:bg-orange-50 px-2.5 py-1 rounded-full font-semibold transition-all shadow-sm active:scale-95"
        >
          <Terminal className="w-3.5 h-3.5" />
          Open Setup Guide & Console
        </button>
      </div>
    </div>
  );
}
