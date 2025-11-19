
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header: React.FC = () => {
    return (
        <header className={styles.header}>
            <div className={styles.navContainer}>
                <Link to="/" className={styles.logo}>
                    QUẢN LÝ SẢN PHẨM
                </Link>
                <nav>
                    <Link to="/" className={styles.navLink}>
                        Trang Chủ
                    </Link>
                    <Link to="/add" className={styles.navLink}>
                        Thêm SP
                    </Link>
                </nav>
            </div>
        </header>
    );
};
export default Header;