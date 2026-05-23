import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import Footer from '../components/Footer/Footer';
import styles from './MealDetail.module.css';

const MealDetail = () => {
    const { id } = useParams();
    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMeal = async () => {
            try {
                setLoading(true);
                const response = await api.get(`/meals/${id}`);
                setMeal(response.data.data);
            } catch (err) {
                setError('Failed to load meal details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchMeal();
    }, [id]);

    if (loading) {
        return (
            <div className={styles.loadingPage}>
                <div className={styles.spinner}></div>
            </div>
        );
    }

    if (error || !meal) {
        return (
            <div className={styles.page}>
                <div className={styles.container}>
                    <div className={styles.error}>
                        <i className="fas fa-exclamation-circle"></i>
                        <span>{error || 'Meal not found'}</span>
                    </div>
                    <Link to="/meals" className={styles.backBtn}>
                        <i className="fas fa-arrow-left"></i>
                        Back to Menu
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const imageUrl = meal.image 
        ? `/uploads/${meal.image}`
        : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop';

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <Link to="/meals" className={styles.backLink}>
                    <i className="fas fa-arrow-left"></i>
                    Back to Menu
                </Link>

                <div className={styles.content}>
                    {/* Image Side */}
                    <div className={styles.imageSide}>
                        <img src={imageUrl} alt={meal.title} className={styles.image} />
                        {meal.category && (
                            <span className={styles.categoryBadge}>{meal.category.title}</span>
                        )}
                    </div>

                    {/* Info Side */}
                    <div className={styles.infoSide}>
                        <h1 className={styles.title}>{meal.title}</h1>
                        
                        <div className={styles.rating}>
                            {[...Array(5)].map((_, i) => (
                                <i key={i} className={`fas fa-star ${styles.star}`}></i>
                            ))}
                            <span className={styles.ratingValue}>(4.8)</span>
                        </div>

                        <p className={styles.description}>{meal.description}</p>

                        {/* Ingredients */}
                        {meal.ingredients?.length > 0 && (
                            <div className={styles.section}>
                                <h3 className={styles.sectionTitle}>
                                    <i className="fas fa-basket-shopping"></i>
                                    Ingredients
                                </h3>
                                <ul className={styles.ingredientsList}>
                                    {meal.ingredients.map((ing, index) => (
                                        <li key={index} className={styles.ingredient}>
                                            <i className="fas fa-check"></i>
                                            {ing.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Restrictions */}
                        {meal.restrictions?.length > 0 && (
                            <div className={styles.section}>
                                <h3 className={styles.sectionTitle}>
                                    <i className="fas fa-triangle-exclamation"></i>
                                    Not Safe For
                                </h3>
                                <div className={styles.restrictions}>
                                    {meal.restrictions.map((rest, index) => (
                                        <span key={index} className={styles.restriction}>
                                            {rest.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {!meal.restrictions?.length && (
                            <div className={styles.safeBadge}>
                                <i className="fas fa-shield-check"></i>
                                <span>Safe for everyone!</span>
                            </div>
                        )}

                        <div className={styles.actions}>
                            <Link to="/meals/recommended" className={styles.primaryBtn}>
                                <span>View My Recommendations</span>
                                <i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default MealDetail;
