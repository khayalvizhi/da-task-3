import { useCallback, useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import type { CartItem, MenuItemType } from "./types";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import AboutPage from "./pages/AboutPage";
import OffersPage from "./pages/OffersPage";
import ContactPage from "./pages/ContactPage";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// Generate a unique browser session ID
function getSessionId() {
  let id = localStorage.getItem("savora-session-id");

  if (!id) {
    id =
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    localStorage.setItem("savora-session-id", id);
  }

  return id;
}

// Scroll to top whenever the page changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}



export default function App() {
  // Unique browser session ID
  const [sessionId] = useState(() => getSessionId());

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Display notification
  const showToast = (message: string) => {
    setToast(message);

    setTimeout(() => {
      setToast(null);
    }, 2000);
  };

  // Fetch cart from MongoDB
  const fetchCart = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_URL}/cart/${sessionId}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch cart");
      }

      const data = await response.json();

      setCart(data.items);
    } catch (error) {
      console.error("Error fetching cart:", error);
      showToast("Unable to load your cart");
    }
  }, [sessionId]);

  // Load existing cart when website opens
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Add item to MongoDB cart
  const addToCart = async (item: MenuItemType) => {
    try {
      const response = await fetch(
        `${API_URL}/cart/${sessionId}/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            itemId: item.id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to add item");
      }

      await fetchCart();

      showToast(`${item.name} added to cart`);
    } catch (error) {
      console.error("Error adding item:", error);
      showToast("Could not add item to cart");
    }
  };

  // Update item quantity in MongoDB
  const changeQty = async (id: number, change: number) => {
    try {
      const existingItem = cart.find((item) => item.id === id);

      if (!existingItem) return;

      const newQuantity = existingItem.quantity + change;

      const response = await fetch(
        `${API_URL}/cart/${sessionId}/update`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            itemId: id,
            quantity: newQuantity,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update quantity");
      }

      await fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
      showToast("Could not update quantity");
    }
  };

  // Remove item from MongoDB cart
  const removeItem = async (id: number) => {
    try {
      const response = await fetch(
        `${API_URL}/cart/${sessionId}/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to remove item");
      }

      await fetchCart();

      showToast("Item removed from cart");
    } catch (error) {
      console.error("Error removing item:", error);
      showToast("Could not remove item");
    }
  };

  // Calculate total cart items
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-ink">
      
      <ScrollToTop />

      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage onAdd={addToCart} />}
          />

          <Route
            path="/menu"
            element={<MenuPage onAdd={addToCart} />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="/offers"
            element={<OffersPage />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route
            path="*"
            element={<HomePage onAdd={addToCart} />}
          />
        </Routes>
      </main>

      <Footer />

      <Cart
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onRemove={removeItem}
      />

      {/* Success notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] animate-toastIn flex items-center gap-2 bg-card border border-gold text-white px-5 py-3 rounded-full shadow-lg shadow-gold/20">
          <CheckCircle size={18} className="text-gold" />
          {toast}
        </div>
      )}
    </div>
  );
}