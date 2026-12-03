import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import CartDrawer from "./components/CartDrawer";
import LandingHeader from "./components/LandingHeader";
import LandingPage from "./layouts/LandingPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import SignInPage from "./pages/SignInPage";
import CategoryPage from "./pages/CategoryPage";
import AdminDashboard from "./pages/AdminDashboard";
import PlantAssistantChat from "./components/PlantAssistantChat";
import { useAuth } from "./context/AuthContext";

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isLoggedIn, logout } = useAuth();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);
  const [paymentNotice, setPaymentNotice] = useState({ type: "", message: "" });

  const selectedCategory = (() => {
    if (location.pathname === "/living-room") return "Living Room";
    if (location.pathname === "/decor") return "Decor";
    if (location.pathname === "/care") return "Care";
    return "Plants";
  })();

  const handleCategoryClick = (category) => {
    if (category === "Plants") {
      if (location.pathname === "/") {
        document.getElementById("shop-picks")?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      navigate("/");
      return;
    }

    if (category === "Living Room") {
      navigate("/living-room");
      return;
    }

    if (category === "Decor") {
      navigate("/decor");
      return;
    }

    if (category === "Care") {
      navigate("/care");
    }
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (productId, amount) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    navigate(`/product/${product.id}`);
  };

  const closeCart = () => setIsCartOpen(false);

  const handleCheckout = async () => {
    if (cartItems.length === 0 || isPaymentLoading) {
      return;
    }

    setIsPaymentLoading(true);
    setPaymentNotice({ type: "", message: "" });

    try {
      const response = await fetch("http://localhost:8000/api/payments/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: cartItems }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Checkout failed");
      }

      if (data.demo) {
        setPaymentNotice({ type: "success", message: "Demo checkout started. Payment verification is ready to test." });
        window.location.href = data.checkoutUrl;
        return;
      }

      const scriptUrl = "https://checkout.razorpay.com/v1/checkout.js";
      const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);

      if (!existingScript) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = scriptUrl;
          script.async = true;
          script.onload = resolve;
          script.onerror = () => reject(new Error("Failed to load Razorpay Checkout"));
          document.body.appendChild(script);
        });
      }

      const razorpayOptions = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "Verdant Plant Store",
        description: "Plant purchase",
        order_id: data.razorpayOrderId,
        handler: async function (paymentResponse) {
          try {
            const verificationResponse = await fetch("http://localhost:8000/api/payments/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                orderId: data.razorpayOrderId,
                paymentId: paymentResponse.razorpay_payment_id,
                signature: paymentResponse.razorpay_signature,
                orderRef: data.orderRef,
              }),
            });

            const verificationData = await verificationResponse.json();

            if (!verificationResponse.ok || verificationData.status !== "paid") {
              throw new Error(verificationData.detail || "Payment verification failed");
            }

            setPaymentNotice({ type: "success", message: "Payment successful and verified." });
            setCartItems([]);
            setIsCartOpen(false);
            navigate("/");
          } catch (error) {
            console.error("Payment verification failed", error);
            setPaymentNotice({ type: "error", message: error.message || "Payment verification failed." });
          } finally {
            setIsPaymentLoading(false);
          }
        },
        theme: {
          color: "#173c2d",
        },
        modal: {
          ondismiss: () => {
            setPaymentNotice({ type: "info", message: "Payment was cancelled. Your cart is still saved." });
            setIsPaymentLoading(false);
          },
        },
      };

      const razorpayInstance = new window.Razorpay(razorpayOptions);
      razorpayInstance.open();
    } catch (error) {
      console.error("Checkout failed", error);
      setPaymentNotice({ type: "error", message: error.message || "Checkout failed. Please try again." });
      setIsPaymentLoading(false);
    }
  };

  return (
    <>
      {paymentNotice.message ? (
        <div
          className={`fixed right-6 top-24 z-65 max-w-sm rounded-2xl border px-4 py-3 text-sm shadow-lg ${
            paymentNotice.type === "success"
              ? "border-[#cfe5d0] bg-[#edf7ee] text-[#173c2d]"
              : paymentNotice.type === "error"
                ? "border-[#f1d5d5] bg-[#fff1f1] text-[#7a2a2a]"
                : "border-[#e4decf] bg-[#f7f4ef] text-[#31453b]"
          }`}
        >
          {paymentNotice.message}
        </div>
      ) : null}
      <LandingHeader
        onOpenSignIn={() => navigate("/signin")}
        onOpenCart={() => setIsCartOpen(true)}
        onShopNow={() => {
          if (location.pathname === "/") {
            document.getElementById("shop-picks")?.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
          navigate("/");
        }}
        onCategoryClick={handleCategoryClick}
        categoryOrder={["Plants", "Living Room", "Decor", "Care"]}
        selectedCategory={selectedCategory}
        cartCount={cartCount}
        isLoggedIn={isLoggedIn}
        user={user}
        onLogout={() => {
          logout();
          navigate("/");
        }}
      />

      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              onProductClick={openProduct}
              onOpenSignIn={() => navigate("/signin")}
  onOpenCart={() => setIsCartOpen(true)}
  onViewProduct={openProduct}
  onAddToCart={addToCart}
            />
          }
        />

        <Route
          path="/signin"
          element={<SignInPage onBack={() => navigate("/")} />}
        />

        <Route
          path="/living-room"
          element={<CategoryPage category="Living Room" />}
        />

        <Route
          path="/decor"
          element={<CategoryPage category="Decor" />}
        />

        <Route
          path="/care"
          element={<CategoryPage category="Care" />}
        />

        <Route
          path="/product/:id"
          element={
            <ProductRoute
              selectedProduct={selectedProduct}
              onAddToCart={addToCart}
              onBack={() => navigate("/")}
            />
          }
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="*"
          element={
            <div className="p-8 text-center">
              <h1 className="text-2xl font-semibold">Page not found</h1>
              <button
                className="mt-4 underline"
                onClick={() => navigate("/")}
              >
                Back to home
              </button>
            </div>
          }
        />
      </Routes>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        cartCount={cartCount}
        subtotal={subtotal}
        onClose={closeCart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        isProcessing={isPaymentLoading}
      />

      <PlantAssistantChat />
    </>
  );
}

function ProductRoute({ selectedProduct, onAddToCart, onBack }) {
  const { id } = useParams();

  // The product is currently held in App state.
  // Direct URL access will need a product lookup by ID.
  if (!selectedProduct || String(selectedProduct.id) !== id) {
    return (
      <div className="p-8">
        <p>Product not found. Please select a product from the homepage.</p>
        <button className="mt-4 underline" onClick={onBack}>
          Back to home
        </button>
      </div>
    );
  }

  return (
    <ProductDetailPage
      product={selectedProduct}
      onAddToCart={onAddToCart}
      onBack={onBack}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;