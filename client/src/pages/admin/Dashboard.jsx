import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Footer from '../../components/Footer/Footer';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const [stats, setStats] = useState({
        meals: 0,
        categories: 0,
        users: 0,
        restrictions: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [mealsRes, categoriesRes, usersRes, restrictionsRes] = await Promise.all([
                    api.get('/meals'),
                    api.get('/categories'),
                    api.get('/users'),
                    api.get('/restrictions')
                ]);
                
                setStats({
                    meals: mealsRes.data.data?.length || 0,
                    categories: categoriesRes.data.data?.length || 0,
                    users: usersRes.data.data?.length || 0,
                    restrictions: restrictionsRes.data.data?.length || 0
                });
            } catch (err) {
                console.error('Error fetching stats:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        { 
            title: 'Total Meals', 
            value: stats.meals, 
            icon: 'fas fa-utensils', 
            color: 'primary',
            link: '/admin/meals'
        },
        { 
            title: 'Categories', 
            value: stats.categories, 
            icon: 'fas fa-tags', 
            color: 'secondary',
            link: '/admin/categories'
        },
        { 
            title: 'Users', 
            value: stats.users, 
            icon: 'fas fa-users', 
            color: 'info',
            link: '#'
        },
        { 
            title: 'Restrictions', 
            value: stats.restrictions, 
            icon: 'fas fa-heart-pulse', 
            color: 'warning',
            link: '/admin/restrictions'
        }
    ];

    const quickActions = [
        { title: 'Add New Meal', desc: 'Create a new meal entry', icon: 'fas fa-plus', link: '/admin/meals', color: 'primary' },
        { title: 'Add Category', desc: 'Create a new category', icon: 'fas fa-tag', link: '/admin/categories', color: 'secondary' },
        { title: 'Add Restriction', desc: 'Add a health condition', icon: 'fas fa-heart-pulse', link: '/admin/restrictions', color: 'warning' },
        { title: 'View Public Site', desc: 'See how users see it', icon: 'fas fa-eye', link: '/meals', color: 'info' }
    ];

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Admin Dashboard</h1>
                        <p className={styles.subtitle}>Manage your SafeMeal platform</p>
                    </div>
                    <Link to="/" className={styles.backBtn}>
                        <i className="fas fa-arrow-left"></i>
                        Back to Site
                    </Link>
                </div>

                {/* Stats Grid */}
                {loading ? (
                    <div className={styles.loading}>
                        <div className={styles.spinner}></div>
                    </div>
                ) : (
                    <div className={styles.statsGrid}>
                        {statCards.map((stat, index) => (
                            <Link key={index} to={stat.link} className={`${styles.statCard} ${styles[stat.color]}`}>
                                <div className={styles.statIcon}>
                                    <i className={stat.icon}></i>
                                </div>
                                <div className={styles.statContent}>
                                    <h3 className={styles.statValue}>{stat.value}</h3>
                                    <p className={styles.statTitle}>{stat.title}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Quick Actions */}
                <div className={styles.actionsSection}>
                    <h2 className={styles.sectionTitle}>Quick Actions</h2>
                    <div className={styles.actionsGrid}>
                        {quickActions.map((action, index) => (
                            <Link key={index} to={action.link} className={`${styles.actionCard} ${styles[action.color]}`}>
                                <div className={styles.actionIcon}>
                                    <i className={action.icon}></i>
                                </div>
                                <div className={styles.actionContent}>
                                    <h4 className={styles.actionTitle}>{action.title}</h4>
                                    <p className={styles.actionDesc}>{action.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Dashboard;
