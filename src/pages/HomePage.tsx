// src/pages/HomePage.tsx
import React, { useState, useMemo } from 'react';
import ProductCard from '../components/product/ProductCard';
import Filters from '../components/ui/Filters';
import Pagination from '../components/ui/Pagination';
import { useProducts } from '../context/ProductContext';
import { Category, Product } from '../types/product';
import styles from './HomePage.module.css';

const ITEMS_PER_PAGE = 6; // Yêu cầu: 6 sản phẩm mỗi trang

const HomePage: React.FC = () => {
    const { state } = useProducts();
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        search: '',
        category: 'Tất cả' as Category | 'Tất cả',
        minPrice: '' as number | '',
        maxPrice: '' as number | '',
    });

    const handleFilterChange = (name: string, value: string | number) => {
        setFilters(prev => ({
            ...prev,
            [name]: value,
        }));
        setCurrentPage(1); // Reset về trang 1 khi lọc/tìm kiếm
    };

    // 1. ÁP DỤNG TÌM KIẾM VÀ LỌC (useMemo để tối ưu)
    const filteredProducts = useMemo(() => {
        let result = state.products;

        // Lọc theo Danh mục
        if (filters.category !== 'Tất cả') {
            result = result.filter(p => p.danhMuc === filters.category);
        }

        // Tìm kiếm theo Tên (Real-time)
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase().trim();
            result = result.filter(p => p.ten.toLowerCase().includes(searchTerm));
        }

        // Lọc theo Khoảng giá (LOGIC ĐÃ SỬA TRIỆT ĐỂ)

        // 1.1 Lọc Giá tối thiểu (Min Price)
        // Chúng ta lấy giá trị minPrice, đảm bảo nó là số (nếu nó là số)
        const minPriceValue = filters.minPrice !== '' ? Number(filters.minPrice) : null;
        if (minPriceValue !== null && !isNaN(minPriceValue)) {
            result = result.filter(p => p.gia >= minPriceValue);
        }

        // 1.2 Lọc Giá tối đa (Max Price)
        const maxPriceValue = filters.maxPrice !== '' ? Number(filters.maxPrice) : null;
        if (maxPriceValue !== null && !isNaN(maxPriceValue)) {
            result = result.filter(p => p.gia <= maxPriceValue);
        }

        return result;
    }, [state.products, filters]);

    // 2. TÍNH TOÁN PHÂN TRANG
    const totalItems = filteredProducts.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, currentPage]);

    return (
        <div className={styles.pageContainer}>
            <h1 className={`${styles.heading} text-2xl font-bold`}>Danh Sách Sản Phẩm</h1>

            <Filters
                {...filters}
                onFilterChange={handleFilterChange}
            />

            {totalItems === 0 ? (
                <p className={styles.emptyState}>
                    Không tìm thấy sản phẩm nào phù hợp với điều kiện tìm kiếm/lọc.
                </p>
            ) : (
                <>
                    <div className={styles.gridContainer}>
                        {paginatedProducts.map((product: Product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={totalItems}
                        itemsPerPage={ITEMS_PER_PAGE}
                        onPageChange={setCurrentPage}
                    />
                </>
            )}
        </div>
    );
};
export default HomePage;