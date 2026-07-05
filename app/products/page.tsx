"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Heart, RefreshCw } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../../lib/data";
import ProductCard from "../../components/product/ProductCard";
import { useShopStore } from "../../store/useShopStore";

import { Suspense } from "react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryParam = searchParams.get("category") || "all";
  const searchParam = searchParams.get("search") || "";
  const wishlistParam = searchParams.get("wishlist") === "true";

  const [searchQuery, setSearchQuery] = React.useState(searchParam);
  const [mounted, setMounted] = React.useState(false);
  const wishlist = useShopStore((state) => state.wishlist);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Update query params
  const setFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilter("search", searchQuery || null);
  };

  // Filter products on the client
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Category Filter
    if (categoryParam !== "all" && product.category !== categoryParam) {
      return false;
    }
    // 2. Search Filter
    if (
      searchParam &&
      !product.name.toLowerCase().includes(searchParam.toLowerCase()) &&
      !product.description.toLowerCase().includes(searchParam.toLowerCase())
    ) {
      return false;
    }
    // 3. Wishlist Filter
    if (wishlistParam) {
      return wishlist.some((item) => item.id === product.id);
    }
    return true;
  });

  const clearAllFilters = () => {
    setSearchQuery("");
    router.push("/products");
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Intro */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-3">
            {wishlistParam ? "Koleksi Favorit Anda" : "Semua Produk"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {wishlistParam
              ? "Furnitur premium terkurasi yang Anda simpan untuk rumah impian Anda."
              : "Jelajahi karya desain terbaik kami untuk menyelaraskan keindahan di setiap ruang."}
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-y border-border py-6 mb-10">
          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-border pl-10 pr-4 py-2 text-sm text-primary placeholder-muted-foreground focus:outline-none focus:border-accent"
            />
            <button type="submit" className="absolute left-3 top-2.5 text-muted-foreground cursor-pointer">
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 items-center justify-center">
            <button
              onClick={() => setFilter("category", "all")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                categoryParam === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-white border border-border text-muted-foreground hover:text-primary hover:border-primary"
              }`}
            >
              Semua
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter("category", cat.id)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  categoryParam === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-white border border-border text-muted-foreground hover:text-primary hover:border-primary"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Additional Filter Switches */}
          <div className="flex gap-4">
            <button
              onClick={() => setFilter("wishlist", wishlistParam ? null : "true")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors ${
                wishlistParam
                  ? "bg-accent/15 border-accent text-accent"
                  : "bg-white border-border text-muted-foreground hover:text-primary hover:border-primary"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${wishlistParam ? "fill-accent" : ""}`} />
              Favorit
            </button>
          </div>
        </div>

        {/* Catalog Content */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-border">
            <SlidersHorizontal className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-serif text-lg font-semibold text-primary mb-2">Produk Tidak Ditemukan</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto mb-6">
              Cobalah untuk mengubah pencarian Anda atau mengatur ulang filter kategori saat ini.
            </p>
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 bg-background min-h-screen flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center">
            <div className="h-8 w-48 bg-neutral-200 mb-4" />
            <div className="h-4 w-64 bg-neutral-100" />
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

