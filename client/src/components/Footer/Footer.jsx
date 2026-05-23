import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import logo from '../../assets/SafeMealLogo.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Brand Column */}
                    <div className={styles.brand}>
                        <Link to="/" className={styles.logo}>
                            <div className={styles.logoIcon}>
                                <img src={logo} alt="logo"/>
                            </div>
                            <span>SafeMeal</span>
                        </Link>
                        <p className={styles.description}>
                            Your trusted partner for healthy, personalized meal recommendations. 
                            Eat safe, live better.
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#" className={styles.socialLink}>
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="https://github.com/yahia-elshamy" className={styles.socialLink}>
                                <i className="fab fa-github"></i>
                            </a>
                            <a href="#" className={styles.socialLink}>
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="https://www.linkedin.com/in/yahia-el-shamy/" className={styles.socialLink}>
                                <i className="fab fa-linkedin-in"></i>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Quick Links</h4>
                        <Link to="/" className={styles.link}>Home</Link>
                        <Link to="/meals" className={styles.link}>Our Menu</Link>
                        <Link to="/meals/recommended" className={styles.link}>For You</Link>
                        <Link to="/profile" className={styles.link}>My Profile</Link>
                    </div>

                    {/* Support */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Support</h4>
                        <Link to="#" className={styles.link}>Help Center</Link>
                        <Link to="#" className={styles.link}>Contact Us</Link>
                        <Link to="#" className={styles.link}>Privacy Policy</Link>
                        <Link to="#" className={styles.link}>Terms of Service</Link>
                    </div>

                    {/* Contact */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Contact</h4>
                        <span className={styles.link}>support@safemeal.com</span>
                        <span className={styles.link}>+1 (555) 123-4567</span>
                        <span className={styles.link}>123 Health Street</span>
                        <span className={styles.link}>New York, NY 10001</span>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        &copy; {currentYear} SafeMeal. All rights reserved.
                    </p>
                    <div className={styles.legalLinks}>
                        <Link to="#" className={styles.legalLink}>Privacy</Link>
                        <Link to="#" className={styles.legalLink}>Terms</Link>
                        <Link to="#" className={styles.legalLink}>Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
