import Hero from '../components/Hero/Hero';
import Features from '../components/Features/Features';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import DishCard from '../components/DishCard/DishCard';
import Testimonials from '../components/Testimonials/Testimonials';
import Newsletter from '../components/Newsletter/Newsletter';
import Footer from '../components/Footer/Footer';
import { useState, useEffect } from 'react';
import api from '../api/axios';
import styles from './Home.module.css';

const Home = () => {
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMeals = async () => {
            try {
                const response = await api.get('/meals');
                setMeals(response.data.data?.slice(0, 6) || []);
            } catch (err) {
                console.error('Error fetching meals:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMeals();
    }, []);

    return (
        <div className={styles.home}>
            <Hero />
            <Features />
            <WhyChooseUs />
            
            {/* Best Sellers Section */}
            <section className={styles.bestSellers}>
                <div className={styles.container}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>Our Best Seller Dishes</h2>
                        <p className={styles.subtitle}>
                            Discover our most loved meals, carefully curated for taste and nutrition
                        </p>
                    </div>

                    {loading ? (
                        <div className={styles.loading}>
                            <div className={styles.spinner}></div>
                        </div>
                    ) : (
                        <div className={styles.grid}>
                            {meals.map(meal => (
                                <DishCard key={meal._id} meal={meal} />
                            ))}
                        </div>
                    )}

                    <div className={styles.cta}>
                        <a href="/meals" className={styles.ctaButton}>
                            <span>View All Dishes</span>
                            <i className="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </section>

            <Testimonials />
            <Newsletter />
            <Footer />
        </div>
    );
};

export default Home;
