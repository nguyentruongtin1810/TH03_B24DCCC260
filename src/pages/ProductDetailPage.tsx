// src/pages/ProductDetailPage.tsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import styles from './HomePage.module.css'; // Tái sử dụng page container

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { state } = useProducts();

    const productId = Number(id);
    const product = state.products.find(p => p.id === productId);

    if (!product) {
        return (
            <div className={`${styles.pageContainer} text-center mt-8 text-2xl font-bold`}>
                404 - Không tìm thấy sản phẩm.
            </div>
        );
    }

    return (
        <div className={styles.pageContainer}>
            <h1 className="text-2xl font-bold mb-6 text-center">Chi Tiết Sản Phẩm: {product.ten}</h1>

            <div className={styles.gridContainer} style={{ maxWidth: '800px', margin: '0 auto', gridTemplateColumns: '1fr' }}>
                <div className={styles.card} style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <p className="mb-4"><strong>ID:</strong> {product.id}</p>
                    <p className="mb-4"><strong>Danh Mục:</strong> <span style={{ padding: '4px 8px', borderRadius: '4px', backgroundColor: '#eef2ff', color: '#4f46e5' }}>{product.danhMuc}</span></p>
                    <p className="mb-4"><strong>Giá:</strong> <span style={{ fontSize: '1.5rem', color: '#059669', fontWeight: 'bold' }}>{formatCurrency(product.gia)}</span></p>
                    <p className="mb-4"><strong>Số Lượng Trong Kho:</strong> {product.soLuong}</p>
                    <div className="mb-6">
                        <p><strong>Mô Tả:</strong></p>
                        <p style={{ marginTop: '0.5rem', lineHeight: '1.8' }}>{product.moTa}</p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button onClick={() => navigate('/')} className="button-secondary">
                            &larr; Quay lại
                        </button>
                        <button onClick={() => navigate(`/edit/${product.id}`)} className="button-primary">
                            Chỉnh Sửa
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductDetailPage;