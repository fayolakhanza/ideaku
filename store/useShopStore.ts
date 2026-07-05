import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product, CartItem, UserProfile } from "../types";

interface ShopState {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  getCartTotal: () => number;
  getCartCount: () => number;
  user: UserProfile | null;
  login: (user: UserProfile) => void;
  logout: () => void;
  updateUser: (user: Partial<UserProfile>) => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],

      addToCart: (product, quantity = 1, color) => {
        set((state) => {
          const existingItemIndex = state.cart.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.selectedColor === (color || product.colors[0]?.name)
          );

          if (existingItemIndex > -1) {
            const updatedCart = [...state.cart];
            updatedCart[existingItemIndex].quantity += quantity;
            return { cart: updatedCart };
          }

          return {
            cart: [
              ...state.cart,
              {
                product,
                quantity,
                selectedColor: color || product.colors[0]?.name,
              },
            ],
          };
        });
      },

      removeFromCart: (productId, color) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(item.product.id === productId && item.selectedColor === color)
          ),
        }));
      },

      updateQuantity: (productId, quantity, color) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId && item.selectedColor === color
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (product) => {
        set((state) => {
          const exists = state.wishlist.some((item) => item.id === product.id);
          if (exists) {
            return {
              wishlist: state.wishlist.filter((item) => item.id !== product.id),
            };
          } else {
            return { wishlist: [...state.wishlist, product] };
          }
        });
      },

      isInWishlist: (productId) => {
        return get().wishlist.some((item) => item.id === productId);
      },

      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      user: null,

      login: (user) => {
        const token = user.token || `user-token-${Math.random().toString(36).substring(2, 10)}-${Date.now()}`;
        const userWithToken = { ...user, token };
        if (typeof window !== "undefined") {
          localStorage.setItem("user_token", token);
          document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
        }
        set({ user: userWithToken });
      },

      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("user_token");
          document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        }
        set({ user: null });
      },

      updateUser: (updatedFields) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedFields } : null,
        })),
    }),
    {
      name: "ideaku-shop-store",
    }
  )
);
