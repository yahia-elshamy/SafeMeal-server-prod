import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import Footer from '../components/Footer/Footer';
import styles from './Auth.module.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please enter both email and password');
            return;
        }

        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            const { user, token } = response.data;
            login(user, token);
            navigate('/meals');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.card}>
                    {/* Left Side - Image */}
                    <div className={styles.imageSide}>
                        <img 
                            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=800&fit=crop" 
                            alt="Healthy Food" 
                            className={styles.image}
                        />
                        <div className={styles.overlay}>
                            <h3 className={styles.overlayTitle}>Welcome Back!</h3>
                            <p className={styles.overlayText}>Sign in to continue your healthy journey</p>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className={styles.formSide}>
                        <div className={styles.formHeader}>
                            <h2 className={styles.formTitle}>Sign In</h2>
                            <p className={styles.formSubtitle}>Enter your credentials to access your account</p>
                        </div>

                        {error && (
                            <div className={styles.error}>
                                <i className="fas fa-exclamation-circle"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Email Address</label>
                                <div className={styles.inputWrapper}>
                                    <i className={`fas fa-envelope ${styles.inputIcon}`}></i>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        className={styles.input}
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Password</label>
                                <div className={styles.inputWrapper}>
                                    <i className={`fas fa-lock ${styles.inputIcon}`}></i>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        className={styles.input}
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.forgotPassword}>
                                <Link to="#" className={styles.link}>Forgot password?</Link>
                            </div>

                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className={styles.spinner}></span>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <i className="fas fa-arrow-right"></i>
                                    </>
                                )}
                            </button>
                        </form>

                        <div className={styles.divider}>
                            <span>or</span>
                        </div>

                        <div className={styles.socialLogin}>
                            <button className={styles.socialBtn}>
                                <i className="fab fa-google"></i>
                                <span>Continue with Google</span>
                            </button>
                        </div>

                        <p className={styles.switchText}>
                            Don't have an account?{' '}
                            <Link to="/register" className={styles.switchLink}>Sign Up</Link>
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Login;
