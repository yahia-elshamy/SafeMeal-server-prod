import { Link } from 'react-router-dom';
import styles from './WhyChooseUs.module.css';

const benefits = [
    {
        icon: 'fas fa-shield-heart',
        title: 'Safe & Reliable',
        description: 'Every meal is checked against your health profile. Only safe options make it to your plate.'
    },
    {
        icon: 'fas fa-list-check',
        title: 'Variety of Options',
        description: 'Browse hundreds of meals across multiple categories. There is always something new to try.'
    },
    {
        icon: 'fas fa-user-doctor',
        title: 'Health Expert Approved',
        description: 'Our meals are curated with nutritionists to ensure they meet dietary health standards.'
    }
];

const WhyChooseUs = () => {
    return (
        <section className={styles.whyChooseUs}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Image Side */}
                    <div className={styles.imageSide}>
                        <div className={styles.imageWrapper}>
                            <img 
                                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=700&fit=crop" 
                                alt="Healthy Salad" 
                                className={styles.mainImage}
                            />
                            <div className={styles.experienceBadge}>
                                <span className={styles.experienceNumber}>5+</span>
                                <span className={styles.experienceText}>Years of Trust</span>
                            </div>
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className={styles.textSide}>
                        <h2 className={styles.title}>
                            Why People Choose Us?
                        </h2>

                        <div className={styles.benefits}>
                            {benefits.map((benefit, index) => (
                                <div key={index} className={styles.benefit}>
                                    <div className={styles.benefitIcon}>
                                        <i className={benefit.icon}></i>
                                    </div>
                                    <div className={styles.benefitContent}>
                                        <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                                        <p className={styles.benefitText}>{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link to="/meals" className={styles.ctaButton}>
                            <span>Explore Our Menu</span>
                            <i className="fas fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
