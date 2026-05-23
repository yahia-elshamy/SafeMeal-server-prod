import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';
import logo from '../../assets/SafeMealLogo.png';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                {/* Logo */}
                <Link to="/" className={styles.logo}>
                    <div className={styles.logoIcon}>
                        <img src={logo} alt="logo" className="navbar-icon"/>
                    </div>
                    <span>SafeMeal</span>
                </Link>

                {/* Navigation Links */}
                <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
                    <li>
                        <Link 
                            to="/" 
                            className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/meals" 
                            className={`${styles.navLink} ${isActive('/meals') ? styles.active : ''}`}
                        >
                            Our Menu
                        </Link>
                    </li>
                    {user && (
                        <li>
                            <Link 
                                to="/meals/recommended" 
                                className={`${styles.navLink} ${isActive('/meals/recommended') ? styles.active : ''}`}
                            >
                                For You
                            </Link>
                        </li>
                    )}
                    {user?.role === 'admin' && (
                        <li>
                            <Link 
                                to="/admin" 
                                className={`${styles.navLink} ${isActive('/admin') ? styles.active : ''}`}
                            >
                                Dashboard
                                <span className={styles.adminBadge}>Admin</span>
                            </Link>
                        </li>
                    )}
                </ul>

                {/* Auth Buttons */}
                {!user ? (
                    <div className={styles.authButtons}>
                        <Link to="/login" className={styles.loginBtn}>
                            Login
                        </Link>
                        <Link to="/register" className={styles.signupBtn}>
                            Sign Up
                        </Link>
                    </div>
                ) : (
                    <div className={styles.userMenu}>
                        <Link to="/profile" className={styles.userName}>
                            {user.name}
                        </Link>
                        <button onClick={handleLogout} className={styles.logoutBtn}>
                            Logout
                        </button>
                    </div>
                )}

                {/* Mobile Menu Toggle */}
                <div 
                    className={styles.menuToggle} 
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
