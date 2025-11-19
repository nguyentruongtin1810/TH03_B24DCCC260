// src/pages/AddProductPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/forms/ProductForm';
import { ProductFormValues } from '../types/product';
import { useProducts } from '../context/ProductContext';
import styles from './HomePage.module.css';

const AddProductPage: React.FC = () => {
    const navigate = useNavigate();
    const { dispatch } = useProducts();

    const handleCreate = (data: ProductFormValues) => {
        dispatch({ type: 'ADD_PRODUCT', payload: data });
        alert('Thêm sản phẩm mới thành công!');
        navigate('/');
    };

    return (
        <div className={styles.pageContainer}>
            <h1 className="text-2xl font-bold text-center mb-4">➕ Thêm Sản Phẩm Mới</h1>
            <ProductForm
                onSubmit={handleCreate}
                submitButtonText="Thêm Sản Phẩm"
            />
        </div>
    );
};
export default AddProductPage;