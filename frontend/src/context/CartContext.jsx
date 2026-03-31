import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const raw = localStorage.getItem("pasteup-cart") || localStorage.getItem("stickerdrop-cart");
    return raw ? JSON.parse(raw) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flashCart, setFlashCart] = useState(false);

  useEffect(() => {
    localStorage.setItem("pasteup-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (sticker, qty = 1) => {
    if (!sticker || sticker.stock < 1) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.sticker === sticker._id);
      if (existing) {
        return prev.map((item) => {
          if (item.sticker !== sticker._id) return item;
          const nextQty = Math.min(item.qty + qty, sticker.stock);
          return { ...item, qty: nextQty };
        });
      }

      return [
        ...prev,
        {
          sticker: sticker._id,
          name: sticker.name,
          price: sticker.price,
          qty: Math.min(qty, sticker.stock),
          stock: sticker.stock,
          image: sticker.image,
          isPremium: Boolean(sticker.isPremium),
          premiumNote: sticker.premiumNote || ""
        }
      ];
    });

    setFlashCart(true);
    setTimeout(() => setFlashCart(false), 500);
  };

  const updateQty = (stickerId, qty) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.sticker !== stickerId) return item;
          return { ...item, qty: Math.max(1, Math.min(qty, item.stock)) };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (stickerId) => {
    setCartItems((prev) => prev.filter((item) => item.sticker !== stickerId));
  };

  const clearCart = () => setCartItems([]);

  const totals = useMemo(() => {
    const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const amount = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    return { count, amount };
  }, [cartItems]);

  const value = {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    flashCart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    totalCount: totals.count,
    totalAmount: totals.amount
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
