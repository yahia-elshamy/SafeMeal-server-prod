import { useState } from 'react';
import styles from './Newsletter.module.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setEmail('');
        }
    };

    return (
        <section className={styles.newsletter}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.textSide}>
                        <h2 className={styles.title}>Join Our Newsletter</h2>
                        <p className={styles.description}>
                            Subscribe to get special offers, free giveaways, and health tips 
                            delivered straight to your inbox.
                        </p>
                    </div>

                    <div className={styles.formSide}>
                        {submitted ? (
                            <div className={styles.success}>
                                <i className="fas fa-check-circle"></i>
                                <span>Thank you for subscribing!</span>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.input}
                                    required
                                />
                                <button type="submit" className={styles.submitBtn}>
                                    <span>Subscribe</span>
                                    <i className="fas fa-paper-plane"></i>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
