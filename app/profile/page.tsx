"use client";

import * as React from "react";
import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useShopStore } from "../../store/useShopStore";
import { User, Mail, Phone, MapPin, LogOut, Edit2, Check, ShoppingBag, Heart, ShieldCheck, Key, AlertCircle } from "lucide-react";

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get("redirect");

  const [mounted, setMounted] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"login" | "register">("login");
  const [isEditing, setIsEditing] = React.useState(false);

  // Zustand state
  const { user, login, logout, updateUser, cart, wishlist, getCartTotal } = useShopStore();

  // Login Form State
  const [loginEmail, setLoginEmail] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [loginError, setLoginError] = React.useState("");

  // Register Form State
  const [registerName, setRegisterName] = React.useState("");
  const [registerEmail, setRegisterEmail] = React.useState("");
  const [registerPassword, setRegisterPassword] = React.useState("");
  const [registerPhone, setRegisterPhone] = React.useState("");
  const [registerAddress, setRegisterAddress] = React.useState("");
  const [registerError, setRegisterError] = React.useState("");

  // Edit Profile Form State
  const [editName, setEditName] = React.useState("");
  const [editEmail, setEditEmail] = React.useState("");
  const [editPhone, setEditPhone] = React.useState("");
  const [editAddress, setEditAddress] = React.useState("");
  const [editSuccess, setEditSuccess] = React.useState(false);

  // Token visualization states
  const [copied, setCopied] = React.useState(false);
  const [showLoginToast, setShowLoginToast] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize edit form when user state changes
  React.useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditEmail(user.email);
      setEditPhone(user.phone);
      setEditAddress(user.address);
    }
  }, [user]);

  // Helper to handle redirect after successful authentication
  const handleAuthSuccess = () => {
    if (redirectPath) {
      router.push(redirectPath);
    }
  };

  // Handle Demo Login
  const handleDemoLogin = () => {
    const demoUser = {
      name: "Joko Supriyanto",
      email: "joko@ideaku.com",
      phone: "+62 812-3456-7890",
      address: "Jl. Jenderal Sudirman No. 21, Jakarta Selatan, DKI Jakarta 12190",
    };
    login(demoUser);
    setLoginError("");
    setShowLoginToast(true);
    setTimeout(() => setShowLoginToast(false), 6000);
    handleAuthSuccess();
  };

  // Handle Login Submit
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError("Silakan isi semua kolom email dan kata sandi.");
      return;
    }
    const dummyUser = {
      name: loginEmail.split("@")[0].replace(".", " ").replace(/\b\w/g, c => c.toUpperCase()),
      email: loginEmail,
      phone: "+62 899-888-777",
      address: "Alamat belum diatur. Klik 'Edit Profil' untuk memperbarui.",
    };
    login(dummyUser);
    setLoginError("");
    setShowLoginToast(true);
    setTimeout(() => setShowLoginToast(false), 6000);
    handleAuthSuccess();
  };

  // Handle Register Submit
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerName || !registerEmail || !registerPassword || !registerPhone || !registerAddress) {
      setRegisterError("Semua data diri wajib diisi.");
      return;
    }
    if (!registerEmail.includes("@")) {
      setRegisterError("Format email tidak valid.");
      return;
    }
    
    const newUser = {
      name: registerName,
      email: registerEmail,
      phone: registerPhone,
      address: registerAddress,
    };
    login(newUser);
    setRegisterError("");
    setShowLoginToast(true);
    setTimeout(() => setShowLoginToast(false), 6000);
    handleAuthSuccess();
  };

  // Handle Edit Submit
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName || !editEmail || !editPhone || !editAddress) {
      return;
    }
    updateUser({
      name: editName,
      email: editEmail,
      phone: editPhone,
      address: editAddress,
    });
    setIsEditing(false);
    setEditSuccess(true);
    setTimeout(() => setEditSuccess(false), 3000);
  };

  const getInitials = (name: string) => {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0] ? parts[0][0].toUpperCase() : "U";
  };

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="w-full bg-background min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        
        {/* LOGGED OUT STATE */}
        {!user ? (
          <div className="max-w-md mx-auto">
            {/* Redirect Notice Banner */}
            {redirectPath === "/checkout" && (
              <div className="mb-6 p-4 bg-[#fbf9f4] border border-accent/30 text-[#8c6b3e] text-xs flex items-start gap-3 shadow-xs">
                <AlertCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px]">Autentikasi Diperlukan</p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    Silakan masuk atau daftar akun terlebih dahulu untuk melanjutkan pembayaran pesanan Anda.
                  </p>
                </div>
              </div>
            )}

            <div className="bg-white border border-border shadow-xs hover-lift rounded-none overflow-hidden">
              {/* Tabs Selector */}
              <div className="flex border-b border-border">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("login");
                    setLoginError("");
                  }}
                  className={`w-1/2 py-4 text-xs font-semibold uppercase tracking-wider text-center border-b-2 transition-all cursor-pointer ${
                    activeTab === "login"
                      ? "border-accent text-primary bg-background/50"
                      : "border-transparent text-muted-foreground hover:text-primary"
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("register");
                    setRegisterError("");
                  }}
                  className={`w-1/2 py-4 text-xs font-semibold uppercase tracking-wider text-center border-b-2 transition-all cursor-pointer ${
                    activeTab === "register"
                      ? "border-accent text-primary bg-background/50"
                      : "border-transparent text-muted-foreground hover:text-primary"
                  }`}
                >
                  Daftar Akun
                </button>
              </div>

              <div className="p-8">
                {/* BRAND HEADER */}
                <div className="text-center mb-8">
                  <span className="font-serif text-3xl font-bold tracking-widest text-primary">
                    ideaku.
                  </span>
                  <p className="text-xs text-muted-foreground mt-2">
                    {activeTab === "login"
                      ? "Masuk untuk melanjutkan belanja Anda"
                      : "Lengkapi data diri untuk membuat akun baru"}
                  </p>
                </div>

                {/* LOGIN FORM */}
                {activeTab === "login" && (
                  <form onSubmit={handleLoginSubmit} className="space-y-5">
                    {loginError && (
                      <div className="p-3 text-xs bg-red-50 text-red-600 border border-red-200">
                        {loginError}
                      </div>
                    )}
                    
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-2">
                        Surel / Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <input
                          type="email"
                          placeholder="nama@email.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-2">
                        Kata Sandi
                      </label>
                      <div className="relative">
                        <Key className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <input
                          type="password"
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground py-3 text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      Masuk Ke Akun
                    </button>

                    <div className="relative my-6 flex items-center justify-center">
                      <div className="border-t border-border w-full absolute" />
                      <span className="bg-white px-3 text-[10px] text-muted-foreground uppercase tracking-widest relative z-10">
                        atau
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      className="w-full border border-accent text-accent py-3 text-xs font-semibold uppercase tracking-wider hover:bg-accent hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Masuk dengan Akun Demo
                    </button>
                  </form>
                )}

                {/* REGISTER FORM */}
                {activeTab === "register" && (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    {registerError && (
                      <div className="p-3 text-xs bg-red-50 text-red-600 border border-red-200">
                        {registerError}
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        placeholder="Masukkan nama lengkap Anda"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                        Surel / Email
                      </label>
                      <input
                        type="email"
                        placeholder="nama@email.com"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                        Kata Sandi
                      </label>
                      <input
                        type="password"
                        placeholder="Buat kata sandi akun"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                        Nomor Telepon
                      </label>
                      <input
                        type="tel"
                        placeholder="Contoh: 081234567890"
                        value={registerPhone}
                        onChange={(e) => setRegisterPhone(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                        Alamat Pengiriman Lengkap
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tuliskan nama jalan, nomor rumah, RT/RW, kecamatan, kota, kode pos"
                        value={registerAddress}
                        onChange={(e) => setRegisterAddress(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-accent text-accent-foreground py-3 text-xs font-semibold uppercase tracking-wider hover:bg-[#a07e4c] transition-colors mt-2 cursor-pointer"
                    >
                      Daftar & Masuk
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* LOGGED IN STATE */
          <div className="space-y-8">
            {/* Success toast notification */}
            {editSuccess && (
              <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2 animate-in fade-in duration-300">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="text-sm font-medium">Profil Anda berhasil diperbarui!</span>
              </div>
            )}

            {/* Login Success Notification */}
            {showLoginToast && user && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-850 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in duration-300">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold block">Login Berhasil!</span>
                    <span className="text-xs text-muted-foreground mt-0.5 block">Token Anda disimpan di localStorage & Cookies.</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <code className="text-[10px] bg-white border border-emerald-100 px-3 py-1.5 font-mono select-all overflow-x-auto whitespace-nowrap block flex-1 md:flex-initial md:max-w-xs rounded-sm">
                    {user.token}
                  </code>
                </div>
              </div>
            )}

            {/* Profile Dashboard Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6 gap-4">
              <div>
                <h1 className="font-serif text-3xl font-bold tracking-wide text-primary">Akun Saya</h1>
                <p className="text-xs text-muted-foreground mt-1">Kelola informasi data diri dan aktivitas belanja Anda</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center justify-center gap-2 border border-border hover:border-red-200 hover:text-red-600 bg-white text-muted-foreground px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Keluar Dari Akun
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Avatar & Quick Stats */}
              <div className="space-y-6">
                {/* User Card */}
                <div className="bg-white border border-border p-6 text-center">
                  <div className="mx-auto w-24 h-24 bg-secondary text-accent rounded-full flex items-center justify-center text-3xl font-bold border-2 border-accent/20 mb-4">
                    {getInitials(user.name)}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-primary">{user.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{user.email}</p>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold uppercase tracking-wider mt-4">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Anggota Premium
                  </span>
                </div>

                {/* Quick Shopping Stats */}
                <div className="bg-white border border-border p-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-border pb-2">
                    Ringkasan Aktivitas
                  </h4>
                  
                  {/* Cart Stat */}
                  <Link href="/cart" className="flex items-center justify-between group py-1">
                    <div className="flex items-center gap-3 text-muted-foreground group-hover:text-accent transition-colors">
                      <ShoppingBag className="h-4.5 w-4.5" />
                      <span className="text-sm">Keranjang Belanja</span>
                    </div>
                    <span className="bg-primary text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  </Link>

                  {/* Wishlist Stat */}
                  <Link href="/products?wishlist=true" className="flex items-center justify-between group py-1">
                    <div className="flex items-center gap-3 text-muted-foreground group-hover:text-accent transition-colors">
                      <Heart className="h-4.5 w-4.5" />
                      <span className="text-sm">Wishlist Saya</span>
                    </div>
                    <span className="bg-accent text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      {wishlist.length}
                    </span>
                  </Link>

                  {/* Total Stat */}
                  <div className="flex items-center justify-between py-1 border-t border-dashed border-border pt-3">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Total Nilai Keranjang</span>
                    <span className="text-sm font-bold text-primary">
                      Rp {getCartTotal().toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Personal Info Form */}
              <div className="lg:col-span-2">
                <div className="bg-white border border-border p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                      <h3 className="font-serif text-lg font-bold text-primary">Informasi Data Diri</h3>
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => setIsEditing(true)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          Ubah Profil
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      /* EDITING FORM */
                      <form onSubmit={handleEditSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
                              Nama Lengkap
                            </label>
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="w-full px-3 py-2 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
                              Surel / Email
                            </label>
                            <input
                              type="email"
                              value={editEmail}
                              onChange={(e) => setEditEmail(e.target.value)}
                              className="w-full px-3 py-2 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
                            Nomor Telepon
                          </label>
                          <input
                            type="tel"
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
                            Alamat Pengiriman Lengkap
                          </label>
                          <textarea
                            rows={4}
                            value={editAddress}
                            onChange={(e) => setEditAddress(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-neutral-50 border border-border focus:border-accent focus:bg-white outline-hidden transition-all resize-none"
                            required
                          />
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button
                            type="submit"
                            className="bg-accent text-accent-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#a07e4c] transition-colors cursor-pointer"
                          >
                            Simpan Perubahan
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIsEditing(false);
                              // Reset edits
                              setEditName(user.name);
                              setEditEmail(user.email);
                              setEditPhone(user.phone);
                              setEditAddress(user.address);
                            }}
                            className="border border-border hover:bg-neutral-50 text-muted-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* STATIC VIEW */
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="flex items-start gap-3">
                            <User className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Nama Lengkap</span>
                              <span className="text-sm font-medium text-primary mt-1 block">{user.name}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Alamat Email</span>
                              <span className="text-sm font-medium text-primary mt-1 block">{user.email}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Nomor Telepon</span>
                            <span className="text-sm font-medium text-primary mt-1 block">{user.phone}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Alamat Pengiriman</span>
                            <span className="text-sm font-medium text-primary mt-1.5 block leading-relaxed">{user.address}</span>
                          </div>
                        </div>

                        {/* Token Sesi Pengguna */}
                        {user.token && (
                          <div className="mt-6 pt-6 border-t border-border flex items-start gap-3">
                            <Key className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                            <div className="w-full">
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Token Sesi (localStorage & Cookie)</span>
                              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mt-1.5 w-full">
                                <code className="text-[11px] bg-neutral-50 border border-border px-3 py-2 text-primary font-mono select-all overflow-x-auto whitespace-nowrap block flex-1 rounded-sm">
                                  {user.token}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard.writeText(user.token || "");
                                    setCopied(true);
                                    setTimeout(() => setCopied(false), 2000);
                                  }}
                                  className="px-4 py-2 border border-accent/20 bg-secondary hover:bg-accent hover:text-white transition-colors duration-200 text-xs font-semibold uppercase tracking-wider cursor-pointer rounded-sm text-center"
                                >
                                  {copied ? "Tersalin!" : "Salin Token"}
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Promo Message */}
                  {!isEditing && (
                    <div className="bg-[#fcfbf9] border border-dashed border-border p-4 mt-8">
                      <p className="text-[11px] text-muted-foreground italic leading-relaxed">
                        * Data pengiriman di atas akan otomatis terisi pada formulir halaman pembayaran (Checkout) untuk memudahkan transaksi Anda di ideaku.
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent" />
      </div>
    }>
      <ProfileContent />
    </Suspense>
  );
}
