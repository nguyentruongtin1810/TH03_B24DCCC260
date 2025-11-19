
export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';


export interface Product {
    id: number;
    ten: string;
    danhMuc: Category;
    gia: number; 
    soLuong: number; 
    moTa: string;
}


export interface ProductState {
    products: Product[];
}


export type ProductAction =
    | { type: 'ADD_PRODUCT'; payload: Product }
    | { type: 'UPDATE_PRODUCT'; payload: Product }
    | { type: 'DELETE_PRODUCT'; payload: number }; 