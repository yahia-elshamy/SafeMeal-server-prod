import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import DishCard from '../components/DishCard/DishCard';
import Footer from '../components/Footer/Footer';
import styles from './Meals.module.css';

const Meals = () => {
    const [meals, setMeals] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [mealsRes, categoriesRes] = await Promise.all([
                    api.get('/meals'),
                    api.get('/categories')
                ]);
                setMeals(mealsRes.data.data || []);
                setCategories(categoriesRes.data.data || []);
            } catch (err) {
                setError('Failed to load meals. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredMeals = meals.filter(meal => {
        const categoryMatch = selectedCategory === 'all' || meal.category?._id === selectedCategory;
        const searchMatch = !searchQuery || meal.title?.toLowerCase().includes(searchQuery.toLowerCase());
        return categoryMatch && searchMatch;
    });

    return (
        <div className={styles.page}>
            {/* Hero Banner */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Our Menu</h1>
                    <p className={styles.heroSubtitle}>Discover delicious, healthy meals curated just for you</p>
                </div>
            </section>

            {/* Filter Section */}
            <section className={styles.filterSection}>
                <div className={styles.container}>
                    {/* Search */}
                    <div className={styles.searchWrapper}>
                        <i className={`fas fa-search ${styles.searchIcon}`}></i>
                        <input
                            type="text"
                            placeholder="Search meals..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={styles.searchInput}
                        />
                    </div>

                    {/* Category Filter */}
                    <div className={styles.categoryFilter}>
                        <button
                            className={`${styles.categoryBtn} ${selectedCategory === 'all' ? styles.active : ''}`}
                            onClick={() => setSelectedCategory('all')}
                        >
                            All
                        </button>
                        {categories.map(cat => (
                            <button
                                key={cat._id}
                                className={`${styles.categoryBtn} ${selectedCategory === cat._id ? styles.active : ''}`}
                                onClick={() => setSelectedCategory(cat._id)}
                            >
                                {cat.title}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meals Grid */}
            <section className={styles.mealsSection}>
                <div className={styles.container}>
                    {loading ? (
                        <div className={styles.loading}>
                            <div className={styles.spinner}></div>
                        </div>
                    ) : error ? (
                        <div className={styles.error}>
                            <i className="fas fa-exclamation-circle"></i>
                            <span>{error}</span>
                        </div>
                    ) : filteredMeals.length === 0 ? (
                        <div className={styles.empty}>
                            <i className="fas fa-utensils"></i>
                            <h3>No meals found</h3>
                            <p>Try adjusting your search or filter</p>
                        </div>
                    ) : (
                        <>
                            <p className={styles.results}>Showing {filteredMeals.length} meals</p>
                            <div className={styles.grid}>
                                {filteredMeals.map(meal => (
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

export default Meals;
