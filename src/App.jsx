import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";

import "./App.css";
import Feed from "./pages/Feed";
import YourProfile from "./pages/YourProfile";
import YourShelf from "./pages/YourShelf";
import YourWishlist from "./pages/YourWishlist";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./AuthContext";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
            <Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
            <Route path="/your-shelf" element={<ProtectedRoute><YourShelf /></ProtectedRoute>} />
            <Route path="/your-wishlist" element={<ProtectedRoute><YourWishlist /></ProtectedRoute>} />
            <Route path="/your-profile" element={<ProtectedRoute><YourProfile /></ProtectedRoute>} />
            <Route path="/login" element={<ProtectedRoute><LogIn /></ProtectedRoute>} />
            <Route path="/signup" element={<ProtectedRoute><SignUp /></ProtectedRoute>} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
