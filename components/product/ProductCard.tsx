"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "../../types";
import { useShopStore } from "../../store/useShopStore";
import { formatPrice } from "../../lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [mounted, setMounted] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const isInWishlist = useShopStore((state) => state.isInWishlist(product.id));
  const addToCart = useShopStore((state) => state.addToCart);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const favoriteActive = mounted && isInWishlist;
  const hoverImage = product.images[1] || product.images[0];

  return (
    <div
      className="group relative flex flex-col bg-card overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Area */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100 transition-colors duration-500">
        <Link href={`/products/${product.id}`} className="absolute inset-0 block">
          {/* Default Image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover object-center transition-all duration-700 ease-in-out ${
              isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
            priority={product.featured}
          />
          {/* Hover Image */}
          <Image
            src={hoverImage}
            alt={`${product.name} alternate`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover object-center transition-all duration-700 ease-in-out absolute inset-0 ${
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          />
        </Link>

        {/* Wishlist Button Overlay */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/80 hover:bg-white text-primary hover:text-accent shadow-sm backdrop-blur-sm transition-all duration-300 transform active:scale-90 cursor-pointer"
          title="Tambah ke Wishlist"
        >
          <Heart
            className={`h-4.5 w-4.5 transition-colors duration-300 ${
              favoriteActive ? "fill-accent text-accent" : "text-primary"
            }`}
          />
        </button>

        {/* Quick Add to Cart Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/20 to-transparent">
          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-neutral-800 py-3 text-xs uppercase tracking-widest font-sans font-medium transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            Tambah Ke Keranjang
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="flex flex-col pt-4 pb-2">
        {/* Category */}
        <span className="text-[11px] font-sans uppercase tracking-widest text-muted-foreground mb-1">
          {product.category.replace("-", " ")}
        </span>

        {/* Product Name */}
        <Link href={`/products/${product.id}`} className="group-hover:text-accent transition-colors duration-300">
          <h3 className="font-serif text-[17px] font-semibold text-primary leading-tight line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <p className="mt-1 text-sm font-medium text-primary/95 font-sans">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}
