
import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { Product, ProductFormValues, Action } from '../types/product';
import { initialProducts } from '../components/data/initialProducts'; 

interface ProductState {
    products: Product[];
}

const initialState: ProductState = {
    products: initialProducts,
};


interface ProductContextType {
    state: ProductState;
    dispatch: React.Dispatch<Action>;
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined);


const productReducer = (state: ProductState, action: Action): ProductState => {
    switch (action.type) {
        case 'ADD_PRODUCT': {
            const newId = Math.max(...state.products.map(p => p.id), 0) + 1;
            const newProduct: Product = { id: newId, ...action.payload };
            return {
                ...state,
                products: [...state.products, newProduct],
            };
        }
        case 'UPDATE_PRODUCT': {
            const { id, data } = action.payload;
            const updatedProducts = state.products.map(p =>
                p.id === id ? { ...data, id } : p
            );
            return {
                ...state,
                products: updatedProducts,
            };
        }
        case 'DELETE_PRODUCT': {
            return {
                ...state,
                products: state.products.filter(p => p.id !== action.payload),
            };
        }
        default:
            return state;
    }
};


interface ProductProviderProps {
    children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
    const [state, dispatch] = useReducer(productReducer, initialState);

    return (
        <ProductContext.Provider value={{ state, dispatch }}>
            {children}
        </ProductContext.Provider>
    );
};


export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};