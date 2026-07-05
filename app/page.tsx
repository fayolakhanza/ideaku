import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Award, ShieldCheck, HeartHandshake } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../lib/data";
import ProductCard from "../components/product/ProductCard";
import DiscountSection from "../components/common/DiscountSection";

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] w-full bg-neutral-900 overflow-hidden flex items-center">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1800"
            alt="Premium living room background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="max-w-2xl text-left text-white">
            <span className="text-xs uppercase tracking-widest text-accent font-sans font-semibold mb-3 block">
              Koleksi Estetis Modern
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Kemewahan Sederhana Untuk Rumah Anda
            </h1>
            <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed mb-8 max-w-lg">
              Setiap potongan furnitur di ideaku dirancang untuk menggabungkan kenyamanan maksimal dengan estetika minimalis modern yang abadi.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-accent text-accent-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#a07e4c] transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
              >
                Lihat Koleksi
                <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Propositions Section */}
      <section className="bg-white border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <Truck className="h-6 w-6 text-accent shrink-0" />
              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-primary">Gratis Pengiriman</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Area Jabodetabek dengan min. belanja</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Award className="h-6 w-6 text-accent shrink-0" />
              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-primary">Kualitas Premium</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Dibuat dari kayu jati & bahan kelas atas</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-6 w-6 text-accent shrink-0" />
              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-primary">Garansi 5 Tahun</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Jaminan konstruksi kokoh & tahan lama</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <HeartHandshake className="h-6 w-6 text-accent shrink-0" />
              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-primary">Layanan Kustom</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Sesuaikan warna & ukuran dengan ruangan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categories Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2">Kategori Pilihan</span>
          <h2 className="font-serif text-3xl font-bold text-primary">Belanja Berdasarkan Ruangan</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group relative aspect-4/5 overflow-hidden bg-neutral-100 flex flex-col justify-end p-6 cursor-pointer"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-80" />
              <div className="relative z-10 text-white">
                <p className="text-[10px] tracking-widest uppercase text-accent mb-1">{category.count} Item</p>
                <h3 className="font-serif text-lg font-semibold tracking-wide">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Elegant Story / Buat Diskon  */}
      <DiscountSection />

      {/* 5. Featured Products Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2">Desain Terlaris</span>
            <h2 className="font-serif text-3xl font-bold text-primary">Koleksi Terpopuler</h2>
          </div>
          <Link
            href="/products"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary hover:text-accent transition-colors"
          >
            Lihat Semua Produk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
