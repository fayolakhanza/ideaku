"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useShopStore } from "../../store/useShopStore";
import { formatPrice } from "../../lib/utils";

export default function CartPage() {
  const [mounted, setMounted] = React.useState(false);

  // Zustand Store
  const cart = useShopStore((state) => state.cart);
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const getCartTotal = useShopStore((state) => state.getCartTotal);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const total = mounted ? getCartTotal() : 0;
  const shipping = total > 5000000 ? 0 : 150000; // Free shipping above 5jt
  const estimasiPajak = total * 0.11; // PPN 11%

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

  return (
    <div className="py-16 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-primary mb-12">
          Keranjang Belanja Anda
        </h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Left: Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="border border-border bg-white divide-y divide-border">
                {cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor}`}
                    className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between"
                  >
                    {/* Product visual info */}
                    <div className="flex gap-4 items-center">
                      <div className="relative aspect-square w-20 bg-neutral-100 overflow-hidden shrink-0 border border-border/40">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <Link
                          href={`/products/${item.product.id}`}
                          className="font-serif font-semibold text-primary hover:text-accent transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1 font-sans">
                          Kategori: {item.product.category.replace("-", " ")}
                        </p>
                        {item.selectedColor && (
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <span className="text-[11px] font-sans text-muted-foreground">
                              Warna: {item.selectedColor}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quantity controls and prices */}
                    <div className="flex w-full sm:w-auto items-center justify-between sm:justify-start gap-8 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-border/60">
                      {/* Qty controls */}
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1,
                              item.selectedColor
                            )
                          }
                          className="px-3 py-1 hover:bg-neutral-50 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-medium font-sans">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1,
                              item.selectedColor
                            )
                          }
                          className="px-3 py-1 hover:bg-neutral-50 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="text-right">
                        <p className="text-sm font-semibold text-primary font-sans">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-sans">
                          {formatPrice(item.product.price)} / pcs
                        </p>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedColor)
                        }
                        className="text-neutral-400 hover:text-red-500 p-2 transition-colors cursor-pointer"
                        title="Hapus barang"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Link */}
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors mt-4"
              >
                <ArrowLeft className="h-4 w-4" /> Lanjutkan Belanja
              </Link>
            </div>

            {/* Right: Cart Summary Panel */}
            <div className="bg-white border border-border p-8">
              <h3 className="font-serif text-lg font-bold text-primary mb-6">
                Ringkasan Pemesanan
              </h3>
              <div className="space-y-4 text-xs font-sans text-muted-foreground">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-primary">
                    {formatPrice(total)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Pengiriman</span>
                  <span className="font-semibold text-primary">
                    {shipping === 0 ? "Gratis" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>PPN (11%)</span>
                  <span className="font-semibold text-primary">
                    {formatPrice(estimasiPajak)}
                  </span>
                </div>
                <hr className="border-border/60 my-2" />
                <div className="flex justify-between text-sm text-primary font-bold">
                  <span>Total Harga</span>
                  <span>{formatPrice(total + shipping + estimasiPajak)}</span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/checkout"
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-neutral-800 text-primary-foreground text-xs uppercase tracking-wider font-semibold py-4 transition-colors cursor-pointer"
                >
                  Lanjut Ke Pembayaran
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {shipping > 0 && (
                <p className="mt-4 text-[10px] text-center text-muted-foreground leading-relaxed">
                  Belanja sebesar <span className="font-semibold text-primary">{formatPrice(5000000)}</span> lagi untuk mendapatkan gratis pengiriman.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-border max-w-2xl mx-auto">
            <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-primary mb-2">
              Keranjang Anda Kosong
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-8 leading-relaxed">
              Anda belum memilih produk apa pun untuk ditambahkan ke keranjang belanja Anda. Temukan berbagai furnitur premium kami sekarang.
            </p>
            <Link
              href="/products"
              className="inline-block bg-primary text-primary-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Mulai Belanja
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
