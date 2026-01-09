import React, { useEffect, useState } from "react";
import { useThemeStore } from "./store/useThemeStore";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import { useUserStore } from "./store/useUserStore";

import LoadingUi from "./components/ui/LoadingUi";

import NotFoundPage from "./pages/NotPageFound";

import AdminPage from "./pages/AdminPage";
import CategoryPage from "./pages/CategoryPage";
import { useCartStore } from "./store/useCartStore";
import CartPage from "./pages/CartPage";

import ProductPage from "./pages/ProductPage";
import SellerHomePage from "./pages/SellerHomePage";
import SellerCreateProductsPage from "./pages/SellerCreateProductsPage";
import SellerProductsPage from "./pages/SellerProductsPage";
import SellerProductPage from "./pages/SellerProductPage";

const App = () => {
  const { user, checkAuth, checkingAuth} = useUserStore();
  const [delayDone, setDelayDone] = useState(false);
  const {getCartItems} = useCartStore();

  useEffect(() => {
    checkAuth();

    const timer = setTimeout(() => setDelayDone(true), 1500);
    return () => clearTimeout(timer);
  }, [checkAuth]);

  useEffect(() => {
    if(!user) return;
    getCartItems()
  }, [getCartItems, user])
  return (
    <div className="h-screen bg-base-300  text-black relative  flex flex-col">
    

      {checkingAuth || !delayDone ? (
        <LoadingUi />
      ) : (
        <div className="relative z-50 h-full flex flex-col overflow-hidden">
          <Navbar />
          <div className="flex-1  overflow-hidden">
            <Routes>
              {/* Root route */}
                <Route
                  path="/"
                  element={
                    user ? (
                      user.role !== "seller" ? (
                        <HomePage />
                      ) : (
                        <Navigate to="/seller" />
                      )
                    ) : (
                      <Navigate to="/login" />
                    )
                  }
                />

              //seller root
                <Route
                  path="/seller"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role === "seller" ? (
                      <SellerHomePage />
                    ) : (
                      <Navigate to="/" />
                    )
                  }
                />

                <Route
                  path="/seller/create"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role === "seller" ? (
                      <SellerCreateProductsPage />
                    ) : (
                      <Navigate to="/" />
                    )
                  }
                />

                <Route
                  path="/seller/products"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role === "seller" ? (
                      <SellerProductsPage />
                    ) : (
                      <Navigate to="/" />
                    )
                  }
                />

              
                <Route
                  path="/secret-dashboard"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role !== "seller" ? (
                      <AdminPage />
                    ) : (
                      <Navigate to="/seller" />
                    )
                  }
                />




          
              <Route
                path="/signup"
                element={!user ? <SignupPage /> : <Navigate to="/" />}
              />

              <Route
                path="/login"
                element={!user ? <LoginPage /> : <Navigate to="/" />}
              />


          
                <Route
                  path="/category/:category"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role !== "seller" ? (
                      <CategoryPage />
                    ) : (
                      <Navigate to="/seller" />
                    )
                  }
                />

                <Route
                  path="/cart"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role !== "seller" ? (
                      <CartPage />
                    ) : (
                      <Navigate to="/seller" />
                    )
                  }
                />


 

  
                <Route
                  path="/product/:id"
                  element={
                    user ? <ProductPage /> : <Navigate to="/login" />
                  }
                />
                <Route
                  path="/seller/product/:id"
                  element={
                    !user ? (
                      <Navigate to="/login" />
                    ) : user.role === "seller" ? (
                      <SellerProductPage />
                    ) : (
                      <Navigate to="/" />
                    )
                  }
                />

           
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </div>
      )}
    </div>


  );
};

export default App;
