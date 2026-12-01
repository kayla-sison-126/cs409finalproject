import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/your-shelf" element={<Shelf />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<YourProfile />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
