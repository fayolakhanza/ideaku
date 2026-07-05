"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, ArrowLeft, Heart, ShoppingBag, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "../../../lib/data";
import { useShopStore } from "../../../store/useShopStore";
import { formatPrice } from "../../../lib/utils";
import ProductCard from "../../../components/product/ProductCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = React.use(params);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

 
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [selectedColor, setSelectedColor] = React.useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = React.useState(1);
  const [mounted, setMounted] = React.useState(false);

 
  const addToCart = useShopStore((state) => state.addToCart);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const isInWishlist = useShopStore((state) => state.isInWishlist(product.id));

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  const handleQuantityChange = (val: number) => {
    setQuantity(Math.max(1, Math.min(product.stock, val)));
  };

  const isFavorited = mounted && isInWishlist;


  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Katalog
        </Link>

      
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 mb-20">
          {/* Column 1: Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-4/5 w-full overflow-hidden bg-neutral-100 border border-border/50">
              <Image
                src={product.images[activeImageIndex]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square overflow-hidden bg-neutral-100 border cursor-pointer transition-all ${
                      activeImageIndex === idx
                        ? "border-accent ring-1 ring-accent"
                        : "border-border/40 hover:border-primary/40"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx}`}
                      fill
                      sizes="(max-width: 768px) 25vw, 15vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Product Info Panel */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <span className="text-xs font-sans font-semibold uppercase tracking-widest text-accent mb-2">
              Koleksi {product.category.replace("-", " ")}
            </span>

            {/* Name */}
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-current"
                        : "text-neutral-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground font-sans">
                {product.rating} ({product.reviewsCount} Ulasan)
              </span>
            </div>

            {/* Price */}
            <p className="font-sans text-2xl font-semibold text-primary mb-6">
              {formatPrice(product.price)}
            </p>

            {/* Divider */}
            <hr className="border-border mb-6" />

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color Swatch Selector */}
            {product.colors.length > 0 && (
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary font-sans block mb-3">
                  Warna: {selectedColor}
                </span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      style={{ backgroundColor: color.hex }}
                      className={`h-7 w-7 rounded-full border cursor-pointer transition-all ${
                        selectedColor === color.name
                          ? "ring-2 ring-accent ring-offset-2 border-transparent scale-110"
                          : "border-neutral-300 hover:scale-105"
                      }`}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Specs / Info Grid */}
            <div className="grid grid-cols-2 gap-4 bg-muted/20 border border-border p-4 mb-8 text-xs font-sans text-muted-foreground">
              <div>
                <span className="block font-semibold text-primary mb-1">Dimensi</span>
                {product.dimensions}
              </div>
              <div>
                <span className="block font-semibold text-primary mb-1">Material Utama</span>
                {product.material}
              </div>
            </div>

            {/* Action Buttons: Qty & AddToCart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Qty Selector */}
              <div className="flex items-center border border-primary h-12">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-4 py-2 hover:bg-neutral-100 text-sm font-semibold transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-sans text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-4 py-2 hover:bg-neutral-100 text-sm font-semibold transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="grow flex items-center justify-center gap-3 bg-primary hover:bg-neutral-800 text-primary-foreground text-xs uppercase tracking-wider font-semibold h-12 transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-4.5 w-4.5" /> Tambah Ke Keranjang
              </button>

              {/* Add to Wishlist Icon Button */}
              <button
                onClick={() => toggleWishlist(product)}
                className="flex items-center justify-center border border-border hover:border-primary text-primary hover:text-accent w-12 h-12 transition-colors cursor-pointer"
                title="Tambah ke Wishlist"
              >
                <Heart className={`h-5 w-5 ${isFavorited ? "fill-accent text-accent" : ""}`} />
              </button>
            </div>

            {/* Short trust factors */}
            <div className="space-y-3 pt-4 border-t border-border text-xs font-sans text-muted-foreground">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-accent" />
                <span>Pengiriman aman berasuransi seluruh Indonesia.</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-accent" />
                <span>Pengembalian produk 7 hari jika barang cacat produksi.</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>Proteksi penuh dengan jaminan konstruksi 5 tahun.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Reviews Panel */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="border-t border-border pt-16 mb-20">
            <h2 className="font-serif text-2xl font-bold text-primary mb-8">
              Ulasan Pelanggan ({product.reviews.length})
            </h2>
            <div className="space-y-8 max-w-3xl">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-border pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-sans font-semibold text-sm text-primary">
                      {rev.author}
                    </h4>
                    <span className="text-xs text-muted-foreground font-sans">
                      {rev.date}
                    </span>
                  </div>
                  <div className="flex text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating ? "fill-current" : "text-neutral-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-border pt-16">
            <h2 className="font-serif text-2xl font-bold text-primary mb-8">
              Koleksi Serupa Yang Anda Sukai
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
