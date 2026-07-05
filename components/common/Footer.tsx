"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div>
            <span className="font-serif text-2xl font-bold tracking-wider text-accent">
              ideaku.
            </span>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed font-sans max-w-xs">
              Membawa keindahan, kesederhanaan, dan fungsionalitas ke dalam setiap sudut rumah tangga Anda. Kami mengurasi furnitur kualitas premium dengan estetika abadi.
            </p>
          </div>

          {/* Column 2: Navigation / Shop Categories */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-accent uppercase font-sans">
              Koleksi Kami
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link href="/products?category=living-room" className="hover:text-accent transition-colors duration-300">
                  Ruang Tamu
                </Link>
              </li>
              <li>
                <Link href="/products?category=dining-room" className="hover:text-accent transition-colors duration-300">
                  Ruang Makan
                </Link>
              </li>
              <li>
                <Link href="/products?category=bedroom" className="hover:text-accent transition-colors duration-300">
                  Kamar Tidur
                </Link>
              </li>
              <li>
                <Link href="/products?category=workspace" className="hover:text-accent transition-colors duration-300">
                  Ruang Kerja
                </Link>
              </li>
              <li>
                <Link href="/products?category=lighting" className="hover:text-accent transition-colors duration-300">
                  Pencahayaan
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-accent uppercase font-sans">
              Layanan Pelanggan
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link href="/faq" className="hover:text-accent transition-colors duration-300">
                  Pertanyaan Umum (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-accent transition-colors duration-300">
                  Informasi Pengiriman
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-accent transition-colors duration-300">
                  Kebijakan Pengembalian
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors duration-300">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-accent uppercase font-sans">
              Newsletter
            </h4>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed max-w-xs">
              Dapatkan pembaruan tentang koleksi terbaru, diskon musiman, dan inspirasi desain interior.
            </p>
            <form className="mt-4 flex max-w-sm" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Alamat email Anda"
                required
                className="w-full bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                className="bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:bg-[#a07e4c] transition-colors duration-300 cursor-pointer"
              >
                Gabung
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-sans">
          <p>© {new Date().getFullYear()} ideaku. E-commerce Furniture Mewah. Hak cipta dilindungi.</p>
          <div className="mt-4 sm:mt-0 flex space-x-6">
            <Link href="/privacy" className="hover:text-neutral-300 transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-neutral-300 transition-colors">
              Syarat Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
