import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import Footer from '../components/Footer/Footer';
import styles from './Auth.module.css';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!name || !email || !password) {
            setError('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            const response = await api.post('/auth/register', { name, email, password });
            const { user, token } = response.data;
            login(user, token);
            navigate('/questionnaire');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
                            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=800&fit=crop" 
                            alt="Healthy Food" 
                            className={styles.image}
                        />
                        <div className={styles.overlay}>
                            <h3 className={styles.overlayTitle}>Join SafeMeal!</h3>
                            <p className={styles.overlayText}>Start your journey to healthier eating today</p>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className={styles.formSide}>
                        <div className={styles.formHeader}>
                            <h2 className={styles.formTitle}>Create Account</h2>
                            <p className={styles.formSubtitle}>Fill in your details to get started</p>
                        </div>

                        {error && (
                            <div className={styles.error}>
                                <i className="fas fa-exclamation-circle"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Full Name</label>
                                <div className={styles.inputWrapper}>
                                    <i className={`fas fa-user ${styles.inputIcon}`}></i>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your full name"
                                        className={styles.input}
                                        required
                                    />
                                </div>
                            </div>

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
                                        placeholder="Create a password"
                                        className={styles.input}
                                        required
                                        minLength={6}
                                    />
                                </div>
                                <span className={styles.hint}>Must be at least 6 characters</span>
                            </div>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Confirm Password</label>
                                <div className={styles.inputWrapper}>
                                    <i className={`fas fa-lock ${styles.inputIcon}`}></i>
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm your password"
                                        className={styles.input}
                                        required
                                    />
                                </div>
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
                                        <span>Create Account</span>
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
                            Already have an account?{' '}
                            <Link to="/login" className={styles.switchLink}>Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Register;
