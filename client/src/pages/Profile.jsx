import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer/Footer';
import styles from './Profile.module.css';

const Profile = () => {
    const { user } = useAuth();

    const formatDate = (dateString) => {
        if (!dateString) return 'Never';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const hasHealthConditions = user?.healthProfile?.conditions?.length > 0;

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.pageTitle}>My Profile</h1>

                <div className={styles.grid}>
                    {/* Account Info Card */}
                    <div className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.cardIcon}>
                                <i className="fas fa-user"></i>
                            </div>
                            <h2 className={styles.cardTitle}>Account Information</h2>
                        </div>
                        
                        <div className={styles.infoList}>
                            <div className={styles.infoItem}>
                                <span className={styles.infoLabel}>
                                    <i className="fas fa-user"></i>
                                    Name
                                </span>
                                <span className={styles.infoValue}>{user?.name}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.infoLabel}>
                                    <i className="fas fa-envelope"></i>
                                    Email
                                </span>
                                <span className={styles.infoValue}>{user?.email}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.infoLabel}>
                                    <i className="fas fa-shield"></i>
                                    Role
                                </span>
                                <span className={`${styles.roleBadge} ${user?.role === 'admin' ? styles.admin : ''}`}>
                                    {user?.role === 'admin' ? 'Administrator' : 'User'}
                                </span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.infoLabel}>
                                    <i className="fas fa-calendar"></i>
                                    Member Since
                                </span>
                                <span className={styles.infoValue}>{formatDate(user?.createdAt)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Health Profile Card */}
                    <div className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.cardIcon}>
                                <i className="fas fa-heart-pulse"></i>
                            </div>
                            <h2 className={styles.cardTitle}>Health Profile</h2>
                        </div>
                        
                        {hasHealthConditions ? (
                            <div className={styles.healthContent}>
                                <p className={styles.healthDesc}>
                                    Your health conditions are used to filter meals that may not be safe for you.
                                </p>
                                <div className={styles.conditionsSection}>
                                    <h4 className={styles.conditionsTitle}>Your Conditions:</h4>
                                    <div className={styles.conditionsList}>
                                        {user.healthProfile.conditions.map((condition, index) => (
                                            <span key={index} className={styles.conditionTag}>
                                                {condition.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <p className={styles.lastUpdated}>
                                    <i className="fas fa-clock"></i>
                                    Last updated: {formatDate(user.healthProfile.completedAt)}
                                </p>
                            </div>
                        ) : (
                            <div className={styles.emptyHealth}>
                                <i className="fas fa-clipboard-x"></i>
                                <p>You haven't set up your health profile yet.</p>
                                <p className={styles.emptySubtext}>Complete the questionnaire to get personalized meal recommendations.</p>
                            </div>
                        )}

                        <Link to="/questionnaire" className={styles.updateBtn}>
                            <i className="fas fa-pencil"></i>
                            {hasHealthConditions ? 'Update Health Profile' : 'Complete Health Profile'}
                        </Link>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className={styles.actionsSection}>
                    <h2 className={styles.actionsTitle}>Quick Actions</h2>
                    <div className={styles.actionsGrid}>
                        <Link to="/meals/recommended" className={styles.actionCard}>
                            <div className={styles.actionIcon}>
                                <i className="fas fa-star"></i>
                            </div>
                            <h4>My Recommendations</h4>
                            <p>View meals safe for you</p>
                        </Link>
                        <Link to="/meals" className={styles.actionCard}>
                            <div className={styles.actionIcon}>
                                <i className="fas fa-utensils"></i>
                            </div>
                            <h4>Browse All Meals</h4>
                            <p>Explore the full catalog</p>
                        </Link>
                        {user?.role === 'admin' && (
                            <Link to="/admin" className={`${styles.actionCard} ${styles.adminCard}`}>
                                <div className={styles.actionIcon}>
                                    <i className="fas fa-chart-line"></i>
                                </div>
                                <h4>Admin Dashboard</h4>
                                <p>Manage the platform</p>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Profile;
