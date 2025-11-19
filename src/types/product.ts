// src/types/product.ts

export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
    id: number; // ID là số (tự động tạo)
    ten: string;
    danhMuc: Category;
    gia: number;
    soLuong: number;
    moTa: string;
}

// Kiểu dữ liệu form (không có ID)
export type ProductFormValues = Omit<Product, 'id'>;

// Kiểu dữ liệu cho Reducer Actions
export type Action =
    | { type: 'ADD_PRODUCT'; payload: ProductFormValues }
    | { type: 'UPDATE_PRODUCT'; payload: { id: number; data: ProductFormValues } }
    | { type: 'DELETE_PRODUCT'; payload: number };