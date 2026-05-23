import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Hero.module.css';

const Hero = () => {
    const { user } = useAuth();

    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Left Content */}
                    <div className={styles.leftContent}>
                        <div className={styles.badge}>
                            <i className={`fas fa-star ${styles.badgeIcon}`}></i>
                            <span>Healthy & Delicious Meals</span>
                        </div>

                        <h1 className={styles.title}>
                            Desire <span className={styles.highlight}>Food</span> for Your Health
                        </h1>

                        <p className={styles.description}>
                            Discover meals tailored to your health conditions. We filter out 
                            unsafe options so you can enjoy worry-free dining every day.
                        </p>

                        <div className={styles.ctaButtons}>
                            <Link to="/meals" className={styles.primaryBtn}>
                                <span>Explore Menu</span>
                                <i className="fas fa-arrow-right"></i>
                            </Link>
                            {!user ? (
                                <Link to="/register" className={styles.secondaryBtn}>
                                    <i className="fas fa-user-plus"></i>
                                    <span>Get Started</span>
                                </Link>
                            ) : (
                                <Link to="/meals/recommended" className={styles.secondaryBtn}>
                                    <i className="fas fa-heart"></i>
                                    <span>My Recommendations</span>
                                </Link>
                            )}
                        </div>

                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>500+</span>
                                <span className={styles.statLabel}>Healthy Meals</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>50+</span>
                                <span className={styles.statLabel}>Categories</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>10k+</span>
                                <span className={styles.statLabel}>Happy Users</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Image */}
                    <div className={styles.rightContent}>
                        <div className={styles.imageWrapper}>
                            <img 
                                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=700&fit=crop" 
                                alt="Healthy Food" 
                                className={styles.mainImage}
                            />
                            
                            <div className={`${styles.floatingCard} ${styles.floatingCard1}`}>
                                <div className={styles.floatingIcon}>
                                    <i className="fas fa-leaf"></i>
                                </div>
                                <div className={styles.floatingContent}>
                                    <span className={styles.floatingTitle}>100% Organic</span>
                                    <span className={styles.floatingText}>Fresh & Healthy</span>
                                </div>
                            </div>
                            
                            <div className={`${styles.floatingCard} ${styles.floatingCard2}`}>
                                <div className={styles.floatingIcon}>
                                    <i className="fas fa-shield-heart"></i>
                                </div>
                                <div className={styles.floatingContent}>
                                    <span className={styles.floatingTitle}>Health First</span>
                                    <span className={styles.floatingText}>Safe for You</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className={`${styles.decorCircle} ${styles.decorCircle1}`}></div>
                        <div className={`${styles.decorCircle} ${styles.decorCircle2}`}></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
