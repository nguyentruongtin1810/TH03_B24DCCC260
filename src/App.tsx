// src/App.tsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import Header from './components/layout/Header';
import HomePage from './pages/HomePage';
import ProductAddPage from './pages/ProductAddPage';
import ProductEditPage from './pages/ProductEditPage';
import ProductDetailPage from './pages/ProductDetailPage';

function App() {
  return (
    // Bọc toàn bộ ứng dụng bằng Router
    <Router>
      {/* Bọc toàn bộ ứng dụng bằng Context Provider */}
      <ProductProvider>
        <Header />
        <main className="container mx-auto p-4 min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<ProductAddPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/edit/:id" element={<ProductEditPage />} />

            {/* Thêm Route cho trang 404 nếu cần */}
            <Route path="*" element={<div className="text-center mt-20 text-xl text-gray-600">404 - Trang không tồn tại</div>} />
          </Routes>
        </main>
      </ProductProvider>
    </Router>
  );
}

export default App;
