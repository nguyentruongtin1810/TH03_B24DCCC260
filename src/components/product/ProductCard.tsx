
import React from 'react';
import { Product } from '../../types/product';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { dispatch } = useProducts();

    const handleDelete = () => {
        if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}"?`)) {
            dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
        }
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <Link to={`/products/${product.id}`}>
                    <h3 className={styles.name}>{product.ten}</h3>
                </Link>
                <span className={styles.category}>{product.danhMuc}</span>
                <p className={styles.price}>{formatCurrency(product.gia)}</p>
                <p className={styles.quantity}>Kho: {product.soLuong}</p>
            </div>

            <p className={styles.description}>{product.moTa}</p>

            <div className={styles.actions}>
                <Link to={`/edit/${product.id}`} className="button-primary">
                    Chỉnh Sửa
                </Link>
                <button onClick={handleDelete} className="button-danger">
                    Xóa
                </button>
            </div>
        </div>
    );
};
export default ProductCard;