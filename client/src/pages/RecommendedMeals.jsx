import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import DishCard from '../components/DishCard/DishCard';
import Footer from '../components/Footer/Footer';
import styles from './RecommendedMeals.module.css';

const RecommendedMeals = () => {
    const { user } = useAuth();
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRecommendedMeals = async () => {
            try {
                setLoading(true);
                const response = await api.get('/meals/recommended');
                setMeals(response.data.data || []);
            } catch (err) {
                setError('Failed to load recommended meals. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchRecommendedMeals();
    }, []);

    const hasHealthConditions = user?.healthProfile?.conditions?.length > 0;

    return (
        <div className={styles.page}>
            {/* Hero Banner */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Recommended For You</h1>
                    <p className={styles.heroSubtitle}>Meals filtered based on your health profile</p>
                </div>
            </section>

            {/* Content */}
            <section className={styles.contentSection}>
                <div className={styles.container}>
                    {/* Health Profile Card */}
                    <div className={styles.profileCard}>
                        <div className={styles.profileHeader}>
                            <i className="fas fa-heart-pulse"></i>
                            <h3>Your Health Profile</h3>
                        </div>
                        
                        {hasHealthConditions ? (
                            <div className={styles.conditions}>
                                <p className={styles.conditionsLabel}>Active Conditions:</p>
                                <div className={styles.conditionList}>
                                    {user.healthProfile.conditions.map((condition, index) => (
                                        <span key={index} className={styles.condition}>
                                            {condition.name}
                                        </span>
                                    ))}
                                </div>
                                <Link to="/questionnaire" className={styles.updateLink}>
                                    <i className="fas fa-pencil"></i>
                                    Update Profile
                                </Link>
                            </div>
                        ) : (
                            <div className={styles.noConditions}>
                                <p>You haven't set any health conditions yet.</p>
                                <Link to="/questionnaire" className={styles.setupBtn}>
                                    Set Up Health Profile
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Meals Grid */}
                    {loading ? (
                        <div className={styles.loading}>
                            <div className={styles.spinner}></div>
                        </div>
                    ) : error ? (
                        <div className={styles.error}>
                            <i className="fas fa-exclamation-circle"></i>
                            <span>{error}</span>
                        </div>
                    ) : meals.length === 0 ? (
                        <div className={styles.empty}>
                            <i className="fas fa-utensils"></i>
                            <h3>No Safe Meals Found</h3>
                            <p>Based on your health conditions, we couldn't find any safe meals.</p>
                            <div className={styles.emptyActions}>
                                <Link to="/questionnaire" className={styles.secondaryBtn}>
                                    Update Profile
                                </Link>
                                <Link to="/meals" className={styles.primaryBtn}>
                                    Browse All Meals
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <p className={styles.results}>
                                Found <span>{meals.length}</span> safe meals for you
                            </p>
                            <div className={styles.grid}>
                                {meals.map(meal => (
                                    <DishCard key={meal._id} meal={meal} />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default RecommendedMeals;
