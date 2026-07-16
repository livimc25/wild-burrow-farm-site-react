import './App.css'
import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Navbar from './shared/components/Navbar'
import HomePage from './features/home/HomePage'
import BlogPage from './features/blog/BlogPage'
import BlogPostPage from './features/blog/BlogPostPage'
import ProductsPage from './features/products/ProductsPage'
import ContactPage from './features/contact/ContactPage'
import PlaceOrderPage from './features/orders/PlaceOrderPage';
import type { ProductItem } from './features/products/products';

function App() {
  const [selectedProducts, setSelectedProducts] = useState<ProductItem[]>([]);

  return (
    <>
      <section id="center">
        <Navbar />
      </section>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/products"
          element={<ProductsPage selectedProducts={selectedProducts} setSelectedProducts={setSelectedProducts} />}
        />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/place-order" element={<PlaceOrderPage selectedProducts={selectedProducts} />} />
      </Routes>
    </>
  )
}

export default App
