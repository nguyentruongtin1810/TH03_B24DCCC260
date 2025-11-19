
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, ProductFormValues, Category } from '../../types/product';
import styles from './ProductForm.module.css';

interface ProductFormProps {
    initialData?: Product;
    onSubmit: (data: ProductFormValues) => void;
    submitButtonText: string;
}

type FormErrors = Partial<Record<keyof ProductFormValues, string>>;
const CATEGORIES: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, submitButtonText }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<ProductFormValues>({
        ten: '',
        danhMuc: CATEGORIES[0],
        gia: 0,
        soLuong: 0,
        moTa: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});

    useEffect(() => {
        if (initialData) {
            setFormData({
                ten: initialData.ten,
                danhMuc: initialData.danhMuc,
                gia: initialData.gia,
                soLuong: initialData.soLuong,
                moTa: initialData.moTa,
            });
        }
    }, [initialData]);

    const validate = (data: ProductFormValues): FormErrors => {
        const newErrors: FormErrors = {};

       
        if (!data.ten.trim() || data.ten.trim().length < 3) {
            newErrors.ten = 'Tên sản phẩm phải có tối thiểu 3 ký tự.';
        }

        
        if (!CATEGORIES.includes(data.danhMuc)) {
            newErrors.danhMuc = 'Danh mục không hợp lệ.';
        }

        
        if (isNaN(data.gia) || data.gia <= 0) {
            newErrors.gia = 'Giá phải là số dương.';
        }

       
        if (isNaN(data.soLuong) || data.soLuong <= 0 || !Number.isInteger(data.soLuong)) {
            newErrors.soLuong = 'Số lượng phải là số nguyên dương.';
        }

        return newErrors;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]:
                (name === 'gia' || name === 'soLuong')
                    ? (value === '' ? 0 : Number(value)) 
                    : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate(formData);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        onSubmit(formData);
    };

    
    const getInputClassName = (name: keyof ProductFormValues) => {
        return `${styles.input} ${errors[name] ? styles.errorInput : ''}`;
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>

            <div className={styles.formGroup}>
                <label htmlFor="ten" className={styles.label}>Tên Sản Phẩm (min 3 ký tự):</label>
                <input
                    id="ten" name="ten" type="text"
                    value={formData.ten} onChange={handleChange}
                    className={getInputClassName('ten')}
                />
                {errors.ten && <p className={styles.error}>{errors.ten}</p>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="danhMuc" className={styles.label}>Danh Mục:</label>
                <select
                    id="danhMuc" name="danhMuc"
                    value={formData.danhMuc} onChange={handleChange}
                    className={getInputClassName('danhMuc')}
                >
                    {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                {errors.danhMuc && <p className={styles.error}>{errors.danhMuc}</p>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="gia" className={styles.label}>Giá (Số dương):</label>
                <input
                    id="gia" name="gia" type="number"
                    min="1" step="1000"
                    value={formData.gia} onChange={handleChange}
                    className={getInputClassName('gia')}
                />
                {errors.gia && <p className={styles.error}>{errors.gia}</p>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="soLuong" className={styles.label}>Số Lượng (Số nguyên dương):</label>
                <input
                    id="soLuong" name="soLuong" type="number"
                    min="1" step="1"
                    value={formData.soLuong} onChange={handleChange}
                    className={getInputClassName('soLuong')}
                />
                {errors.soLuong && <p className={styles.error}>{errors.soLuong}</p>}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="moTa" className={styles.label}>Mô Tả:</label>
                <textarea
                    id="moTa" name="moTa"
                    value={formData.moTa} onChange={handleChange}
                    className={`${styles.textarea} ${errors.moTa ? styles.errorInput : ''}`}
                />
                {errors.moTa && <p className={styles.error}>{errors.moTa}</p>}
            </div>

            <div className={styles.actions}>
                <button type="button" onClick={() => navigate('/')} className={styles.backButton}>
                    Quay Lại
                </button>
                <button type="submit" className={`${styles.submitButton} button-primary`}>
                    {submitButtonText}
                </button>
            </div>
        </form>
    );
};
export default ProductForm;