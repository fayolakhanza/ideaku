"use client";

import * as React from "react";
import Image from "next/image";
import { Clock, Ticket, Copy, Check } from "lucide-react";

export default function DiscountSection() {
  const [timeLeft, setTimeLeft] = React.useState({ hours: 0, minutes: 0, seconds: 0 });
  const [copied, setCopied] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Target: midnight of current day
      const diff = midnight.getTime() - now.getTime();
      
      let hours = Math.floor(diff / (1000 * 60 * 60));
      let minutes = Math.floor((diff / (1000 * 60)) % 60);
      let seconds = Math.floor((diff / 1000) % 60);
      
      return { hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("IDEAKU50");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatNumber = (num: number) => {
    return num.toString().padStart(2, "0");
  };

  return (
    <section className="bg-[#f3ece0] py-16 sm:py-24 w-full relative overflow-hidden">
      {/* Decorative subtle background shapes */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Designer Chair Image */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <div className="relative aspect-[4/5] w-full max-w-[420px] bg-neutral-200 shadow-xl border border-accent/20 rounded-3xl overflow-hidden hover-lift rounded-tr-[90px] rounded-bl-[90px] transition-all duration-700">
              <Image
                src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1200"
                alt="Kursi Desainer Jati Premium"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Special Promotion & Countdown Info */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-accent/15 border border-accent/30 text-accent rounded-full text-xs font-semibold uppercase tracking-wider">
              <Ticket className="h-3.5 w-3.5" />
              Penawaran Terbatas
            </div>

            {/* Main Header Text */}
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
                Keindahan Abadi Jati Pilihan
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl font-sans">
                Setiap detail kursi kayu jati kami dibuat secara manual oleh pengrajin ahli lokal untuk memastikan kekokohan struktur dan kenyamanan duduk maksimal. Nikmati penawaran diskon spesial yang dirancang khusus untuk mempercantik hunian minimalis Anda.
              </p>
            </div>

            {/* Countdown Timer Widget */}
            {mounted && (
              <div className="space-y-3">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-primary/70 flex items-center gap-1.5 font-sans">
                  <Clock className="h-3.5 w-3.5 text-accent animate-pulse" /> Sisa Waktu Promo Hari Ini:
                </span>
                
                <div className="flex items-center gap-3 sm:gap-4 font-sans">
                  {/* Hours */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-accent/20 rounded-2xl flex flex-col items-center justify-center shadow-xs transition-transform hover:scale-105 duration-300">
                    <span className="text-2xl sm:text-3xl font-bold font-serif text-accent tracking-tighter">
                      {formatNumber(timeLeft.hours)}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">
                      Jam
                    </span>
                  </div>

                  <span className="text-xl sm:text-2xl font-bold text-accent/60">:</span>

                  {/* Minutes */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-accent/20 rounded-2xl flex flex-col items-center justify-center shadow-xs transition-transform hover:scale-105 duration-300">
                    <span className="text-2xl sm:text-3xl font-bold font-serif text-accent tracking-tighter">
                      {formatNumber(timeLeft.minutes)}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">
                      Menit
                    </span>
                  </div>

                  <span className="text-xl sm:text-2xl font-bold text-accent/60">:</span>

                  {/* Seconds */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-accent/20 rounded-2xl flex flex-col items-center justify-center shadow-xs transition-transform hover:scale-105 duration-300">
                    <span className="text-2xl sm:text-3xl font-bold font-serif text-accent tracking-tighter">
                      {formatNumber(timeLeft.seconds)}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">
                      Detik
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Voucher Ticket with Side Curvature Cutouts */}
            <div className="border-2 border-dashed border-accent/30 bg-white p-5 sm:p-6 rounded-2xl relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 max-w-lg shadow-xs hover:border-accent transition-colors duration-300">
              {/* Curve Cutouts */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2.5 w-5 h-10 bg-[#f3ece0] rounded-r-full border-r border-t border-b border-accent/25" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2.5 w-5 h-10 bg-[#f3ece0] rounded-l-full border-l border-t border-b border-accent/25" />

              {/* Coupon Info */}
              <div className="flex items-center gap-4 pl-3 sm:pl-4">
                <Ticket className="h-7 w-7 text-accent shrink-0" />
                <div className="space-y-0.5">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-muted-foreground font-sans">
                    KODE KUPON PROMO
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg sm:text-xl font-bold font-serif text-primary tracking-wider">
                      IDEAKU50
                    </span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-accent text-accent-foreground rounded-sm">
                      50% OFF
                    </span>
                  </div>
                </div>
              </div>

              {/* Copy Coupon Action Button */}
              <button
                type="button"
                onClick={handleCopy}
                className="w-full sm:w-auto bg-primary hover:bg-neutral-800 text-primary-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer z-10 rounded-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-secondary animate-scale" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Kode</span>
                  </>
                )}
              </button>
            </div>

            {/* Fine Print Note */}
            <p className="text-[10px] sm:text-[11px] text-muted-foreground italic leading-relaxed max-w-md font-sans">
              * Kupon ini hanya bersifat simulasi tampilan (pemanis estetika visual website) dan tidak dapat memotong nilai transaksi belanja sesungguhnya.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
