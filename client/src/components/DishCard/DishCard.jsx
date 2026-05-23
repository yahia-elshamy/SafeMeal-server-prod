import { Link } from 'react-router-dom';
import styles from './DishCard.module.css';

const DishCard = ({ meal }) => {
    const imageUrl = meal.image 
        ? `/uploads/${meal.image}`
        : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';

    return (
        <div className={styles.dishCard}>
            <div className={styles.imageWrapper}>
                <img 
                    src={imageUrl} 
                    alt={meal.title} 
                    className={styles.image}
                />
                {meal.category && (
                    <span className={styles.categoryBadge}>
                        {meal.category.title}
                    </span>
                )}
                {meal.restrictions?.length > 0 && (
                    <span className={styles.restrictionBadge}>
                        {meal.restrictions.length} Restriction{meal.restrictions.length > 1 ? 's' : ''}
                    </span>
                )}
            </div>
            
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{meal.title}</h3>
                    <span className={styles.price}>${Math.floor(Math.random() * 15) + 10}</span>
                </div>
                
                <p className={styles.description}>
                    {meal.description}
                </p>
                
                <div className={styles.footer}>
                    <div className={styles.rating}>
                        {[...Array(5)].map((_, i) => (
                            <i key={i} className={`fas fa-star ${styles.star}`}></i>
                        ))}
                        <span className={styles.ratingValue}>(4.8)</span>
                    </div>
                    
                    <Link to={`/meals/${meal._id}`} className={styles.viewBtn}>
                        <span>View</span>
                        <i className="fas fa-arrow-right"></i>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DishCard;
