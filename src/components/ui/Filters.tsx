
import React from 'react';
import { Category } from '../../types/product';
import styles from './Filters.module.css';

interface FiltersProps {
    search: string;
    category: Category | 'Tất cả';
    minPrice: number | '';
    maxPrice: number | '';
    onFilterChange: (name: string, value: string | number) => void;
}

const CATEGORIES: (Category | 'Tất cả')[] = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const Filters: React.FC<FiltersProps> = ({ search, category, minPrice, maxPrice, onFilterChange }) => {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        // Xử lý giá trị số
        const finalValue: string | number = (name === 'minPrice' || name === 'maxPrice') && value !== '' ? Number(value) : value;
        onFilterChange(name, finalValue);
    };

    return (
        <div className={styles.filterContainer}>
            <div className={styles.grid}>
                <div>
                    <label htmlFor="search" className={styles.label}>Tìm kiếm theo tên (Real-time):</label>
                    <input
                        id="search" name="search" type="text"
                        value={search} onChange={handleChange}
                        className={styles.input}
                        placeholder="Nhập tên sản phẩm..."
                    />
                </div>

                <div>
                    <label htmlFor="category" className={styles.label}>Lọc theo danh mục:</label>
                    <select
                        id="category" name="category"
                        value={category} onChange={handleChange}
                        className={styles.select}
                    >
                        {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div className={styles.priceFilter}>
                    <label className={styles.label}>Lọc theo khoảng giá:</label>
                    <div className={styles.priceGroup}>
                        <input
                            name="minPrice" type="number"
                            value={minPrice} onChange={handleChange}
                            className={styles.input}
                            placeholder="Giá từ"
                        />
                        <input
                            name="maxPrice" type="number"
                            value={maxPrice} onChange={handleChange}
                            className={styles.input}
                            placeholder="Giá đến"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Filters;