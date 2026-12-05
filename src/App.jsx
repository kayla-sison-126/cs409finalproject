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

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/your-shelf" element={<YourShelf />} />
          <Route path="/your-wishlist" element={<YourWishlist />} />
          <Route path="/your-profile" element={<YourProfile />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
