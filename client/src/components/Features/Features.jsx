import styles from './Features.module.css';

const features = [
    {
        icon: 'fas fa-leaf',
        title: 'Organic Food',
        description: 'Made with fresh, organic ingredients for a healthier you.'
    },
    {
        icon: 'fas fa-heart-pulse',
        title: 'Health Focused',
        description: 'Meals designed with your health conditions in mind.'
    },
    {
        icon: 'fas fa-utensils',
        title: 'Quality Recipes',
        description: 'Expert-crafted recipes that taste amazing and nourish your body.'
    },
    {
        icon: 'fas fa-truck-fast',
        title: 'Quick & Easy',
        description: 'Find the perfect meal in seconds with our smart filters.'
    }
];

const Features = () => {
    return (
        <section className={styles.features}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Why Choose SafeMeal?</h2>
                    <p className={styles.subtitle}>
                        We make healthy eating simple, safe, and delicious for everyone.
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.featureCard}>
                            <div className={styles.iconWrapper}>
                                <i className={feature.icon}></i>
                            </div>
                            <h3 className={styles.featureTitle}>{feature.title}</h3>
                            <p className={styles.featureDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
