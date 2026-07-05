"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Heart, Menu, X, User } from "lucide-react";
import { useShopStore } from "../../store/useShopStore";
import { cn } from "../../lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  // Zustand stores
  const cartCount = useShopStore((state) => state.getCartCount());
  const wishlistCount = useShopStore((state) => state.wishlist.length);
  const user = useShopStore((state) => state.user);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const navigation = [
    { name: "Beranda", href: "/" },
    { name: "Produk", href: "/products" },
    { name: "Koleksi", href: "/products?category=living-room" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary hover:text-accent p-2 cursor-pointer"
            >
              <span className="sr-only">Buka Menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 md:flex-none flex justify-center md:justify-start">
            <Link href="/" className="group">
              <span className="font-serif text-2xl font-bold tracking-wider text-primary group-hover:text-accent transition-colors duration-300">
                ideaku.
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8 lg:space-x-12">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium tracking-wider uppercase transition-colors duration-300 hover:text-accent py-2 relative",
                    isActive ? "text-accent" : "text-muted-foreground"
                  )}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Icons Group */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Wishlist Icon */}
            <Link
              href="/products?wishlist=true"
              className="p-2 text-primary hover:text-accent transition-colors duration-300 relative"
              title="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-bold leading-none text-white bg-accent rounded-full transform translate-x-1 -translate-y-1">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              href="/cart"
              className="p-2 text-primary hover:text-accent transition-colors duration-300 relative"
              title="Keranjang Belanja"
            >
              <ShoppingBag className="h-5 w-5" />
              {mounted && cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-bold leading-none text-white bg-primary rounded-full transform translate-x-1 -translate-y-1">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile/Account Icon */}
            {mounted && user ? (
              <Link
                href="/profile"
                className="flex items-center gap-2 group p-1"
                title={`Profil Saya (${user.name})`}
              >
                <div className="w-8 h-8 rounded-full bg-secondary text-accent flex items-center justify-center text-xs font-bold border border-accent/20 transition-transform group-hover:scale-105">
                  {(() => {
                    const parts = user.name.trim().split(" ");
                    if (parts.length >= 2) {
                      return (parts[0][0] + parts[1][0]).toUpperCase();
                    }
                    return parts[0] ? parts[0][0].toUpperCase() : "U";
                  })()}
                </div>
                <span className="text-xs font-medium text-primary hover:text-accent transition-colors hidden md:inline max-w-[100px] truncate">
                  {user.name.split(" ")[0]}
                </span>
              </Link>
            ) : (
              <Link
                href="/profile"
                className="p-2 text-primary hover:text-accent transition-colors duration-300 hidden sm:block"
                title="Akun Saya"
              >
                <User className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-1 px-4 py-6">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-3 py-3 text-base font-medium tracking-wide uppercase rounded-none transition-colors",
                    isActive
                      ? "text-accent bg-muted/20"
                      : "text-muted-foreground hover:text-accent"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
            {mounted && user ? (
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 text-base font-medium tracking-wide uppercase text-muted-foreground hover:text-accent flex items-center justify-between"
              >
                <span>Akun Saya ({user.name.split(" ")[0]})</span>
                <span className="w-6 h-6 rounded-full bg-secondary text-accent flex items-center justify-center text-[10px] font-bold border border-accent/20">
                  {(() => {
                    const parts = user.name.trim().split(" ");
                    if (parts.length >= 2) {
                      return (parts[0][0] + parts[1][0]).toUpperCase();
                    }
                    return parts[0] ? parts[0][0].toUpperCase() : "U";
                  })()}
                </span>
              </Link>
            ) : (
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium tracking-wide uppercase text-muted-foreground hover:text-accent"
              >
                Akun Saya
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
