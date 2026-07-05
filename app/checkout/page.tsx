"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CheckCircle2, ShoppingBag, ArrowLeft, CreditCard, Landmark, Wallet } from "lucide-react";
import { useShopStore } from "../../store/useShopStore";
import { formatPrice } from "../../lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);
  const [orderPlaced, setOrderPlaced] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState("bank-transfer");

  // Form State
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  // Zustand Store
  const cart = useShopStore((state) => state.cart);
  const getCartTotal = useShopStore((state) => state.getCartTotal);
  const clearCart = useShopStore((state) => state.clearCart);
  const user = useShopStore((state) => state.user);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
        address: prev.address || user.address || "",
      }));
    }
  }, [user]);

  const total = mounted ? getCartTotal() : 0;
  const shipping = total > 5000000 ? 0 : 150000;
  const tax = total * 0.11;
  const grandTotal = total + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/profile?redirect=/checkout");
      return;
    }
    // Simulate order placement
    setOrderPlaced(true);
    clearCart();
  };

  if (!mounted) {
    return (
      <div className="py-24 bg-background min-h-[50vh] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-48 bg-neutral-200 mb-4" />
          <div className="h-4 w-64 bg-neutral-100" />
        </div>
      </div>
    );
  }

  // Order Placed Success View
  if (orderPlaced) {
    return (
      <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
        <div className="max-w-md w-full bg-white border border-border p-10 text-center shadow-sm">
          <CheckCircle2 className="h-16 w-16 text-accent mx-auto mb-6 animate-bounce" />
          <h2 className="font-serif text-2xl font-bold text-primary mb-3">
            Pemesanan Berhasil!
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-8">
            Terima kasih atas pesanan Anda, <span className="font-semibold text-primary">{formData.fullName}</span>. Kami telah mengirimkan konfirmasi pemesanan dan detail pembayaran ke <span className="font-semibold text-primary">{formData.email}</span>.
          </p>
          <div className="bg-muted/30 border border-border p-4 mb-8 text-left text-xs font-sans text-muted-foreground space-y-1">
            <p><span className="font-medium text-primary">Metode:</span> {paymentMethod === "bank-transfer" ? "Transfer Bank Manual" : paymentMethod === "credit-card" ? "Kartu Kredit/Debit" : "E-Wallet (Gopay/OVO)"}</p>
            <p><span className="font-medium text-primary">Jumlah Bayar:</span> {formatPrice(grandTotal)}</p>
            <p><span className="font-medium text-primary">Alamat Kirim:</span> {formData.address}, {formData.city}</p>
          </div>
          <Link
            href="/"
            className="inline-block bg-primary text-primary-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors w-full cursor-pointer"
          >
            Kembali Ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Link */}
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Keranjang
        </Link>

        <h1 className="font-serif text-3xl font-bold text-primary mb-12">
          Penyelesaian Pemesanan
        </h1>

        {cart.length > 0 ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Left Column: Form Details & Payment */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Address */}
              <div className="bg-white border border-border p-8">
                <h3 className="font-serif text-lg font-bold text-primary mb-6">
                  Detail Pengiriman
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-2.5 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent"
                      placeholder="Contoh: Joko Supriyanto"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-2.5 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-2.5 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent"
                      placeholder="08123456789"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Alamat Lengkap Rumah
                    </label>
                    <textarea
                      name="address"
                      required
                      rows={3}
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-2.5 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent resize-none"
                      placeholder="Nama jalan, nomor rumah, RT/RW, Kecamatan, Kelurahan"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Kota
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-2.5 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent"
                      placeholder="Jakarta Selatan"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Kode Pos
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-2.5 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent"
                      placeholder="12345"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Selector */}
              <div className="bg-white border border-border p-8">
                <h3 className="font-serif text-lg font-bold text-primary mb-6">
                  Metode Pembayaran
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank-transfer")}
                    className={`flex flex-col items-center justify-center p-5 border text-center transition-all cursor-pointer ${
                      paymentMethod === "bank-transfer"
                        ? "border-accent bg-accent/5 text-accent font-semibold"
                        : "border-border hover:border-primary text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Landmark className="h-6 w-6 mb-2" />
                    <span className="text-[11px] uppercase tracking-wider font-sans">Transfer Bank</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("credit-card")}
                    className={`flex flex-col items-center justify-center p-5 border text-center transition-all cursor-pointer ${
                      paymentMethod === "credit-card"
                        ? "border-accent bg-accent/5 text-accent font-semibold"
                        : "border-border hover:border-primary text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <CreditCard className="h-6 w-6 mb-2" />
                    <span className="text-[11px] uppercase tracking-wider font-sans">Kartu Kredit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("e-wallet")}
                    className={`flex flex-col items-center justify-center p-5 border text-center transition-all cursor-pointer ${
                      paymentMethod === "e-wallet"
                        ? "border-accent bg-accent/5 text-accent font-semibold"
                        : "border-border hover:border-primary text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Wallet className="h-6 w-6 mb-2" />
                    <span className="text-[11px] uppercase tracking-wider font-sans">E-Wallet</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Checkout Summary Panel */}
            <div className="space-y-6">
              <div className="bg-white border border-border p-8">
                <h3 className="font-serif text-lg font-bold text-primary mb-6">
                  Detail Pesanan
                </h3>

                {/* Items preview list */}
                <div className="divide-y divide-border/60 max-h-60 overflow-y-auto mb-6 pr-2">
                  {cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedColor}`}
                      className="py-3 flex gap-3 items-center justify-between"
                    >
                      <div className="flex gap-2 items-center min-w-0">
                        <div className="relative aspect-square w-10 bg-neutral-50 overflow-hidden shrink-0 border border-border/40">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-primary truncate font-sans">
                            {item.product.name}
                          </p>
                          <p className="text-[10px] text-muted-foreground font-sans">
                            {item.quantity}x • {item.selectedColor}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-primary font-sans shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <hr className="border-border/60 mb-6" />

                {/* Fees details */}
                <div className="space-y-3.5 text-xs font-sans text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-primary">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pengiriman</span>
                    <span className="font-semibold text-primary">
                      {shipping === 0 ? "Gratis" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>PPN (11%)</span>
                    <span className="font-semibold text-primary">{formatPrice(tax)}</span>
                  </div>
                  <hr className="border-border/60 my-2" />
                  <div className="flex justify-between text-sm text-primary font-bold">
                    <span>Total Pembayaran</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center bg-primary hover:bg-neutral-800 text-primary-foreground text-xs uppercase tracking-wider font-semibold py-4 transition-colors cursor-pointer"
                  >
                    Konfirmasi & Bayar
                  </button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="text-center py-20 bg-white border border-border max-w-xl mx-auto">
            <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-primary mb-2">
              Tidak Ada Item Untuk Dicheckout
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-8">
              Pilih beberapa produk berkualitas tinggi dan tambahkan ke keranjang belanja Anda terlebih dahulu.
            </p>
            <Link
              href="/products"
              className="bg-primary text-primary-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors inline-block cursor-pointer"
            >
              Cari Produk
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
