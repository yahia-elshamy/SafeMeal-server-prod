import { useState } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        quote: "SafeMeal has completely transformed how I eat. As someone with diabetes, I always struggled to find safe meals. Now I can browse with confidence knowing everything shown is good for me!",
        author: "Sarah Johnson",
        role: "Diabetes Patient",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
        quote: "The personalized recommendations are spot on! I've discovered so many delicious meals that fit my gluten-free diet. Highly recommend to anyone with dietary restrictions.",
        author: "Michael Chen",
        role: "Gluten Intolerant",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
        quote: "Finally, an app that understands health-conscious eating! The variety of meals is amazing, and I love how easy it is to filter by my specific needs.",
        author: "Emily Rodriguez",
        role: "Health Enthusiast",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    }
];

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className={styles.testimonials}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Image Side */}
                    <div className={styles.imageSide}>
                        <div className={styles.imageWrapper}>
                            <div className={styles.decorShape}></div>
                            <img 
                                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&h=600&fit=crop" 
                                alt="Chef" 
                                className={styles.mainImage}
                            />
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className={styles.textSide}>
                        <div className={styles.header}>
                            <span className={styles.label}>Customer Feedback</span>
                            <h2 className={styles.title}>What Our Customers Say</h2>
                        </div>

                        <div className={styles.testimonialCard}>
                            <i className={`fas fa-quote-left ${styles.quoteIcon}`}></i>
                            <p className={styles.quote}>
                                {testimonials[activeIndex].quote}
                            </p>
                            <div className={styles.author}>
                                <img 
                                    src={testimonials[activeIndex].image} 
                                    alt={testimonials[activeIndex].author}
                                    className={styles.authorImage}
                                />
                                <div className={styles.authorInfo}>
                                    <span className={styles.authorName}>{testimonials[activeIndex].author}</span>
                                    <span className={styles.authorRole}>{testimonials[activeIndex].role}</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.navigation}>
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    className={`${styles.dot} ${index === activeIndex ? styles.active : ''}`}
                                    onClick={() => setActiveIndex(index)}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
