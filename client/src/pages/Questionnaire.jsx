import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import Footer from '../components/Footer/Footer';
import styles from './Questionnaire.module.css';

const Questionnaire = () => {
    const navigate = useNavigate();
    const [restrictions, setRestrictions] = useState([]);
    const [selectedConditions, setSelectedConditions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRestrictions = async () => {
            try {
                setLoading(true);
                const response = await api.get('/restrictions');
                setRestrictions(response.data.data || []);
            } catch (err) {
                setError('Failed to load health conditions. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchRestrictions();
    }, []);

    const handleConditionChange = (restrictionId) => {
        setSelectedConditions(prev => {
            if (prev.includes(restrictionId)) {
                return prev.filter(id => id !== restrictionId);
            } else {
                return [...prev, restrictionId];
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            await api.put('/users/health-profile', {
                conditions: selectedConditions
            });
            navigate('/meals/recommended');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save health profile. Please try again.');
            setSaving(false);
        }
    };

    const handleSkip = () => {
        navigate('/meals');
    };

    if (loading) {
        return (
            <div className={styles.loadingPage}>
                <div className={styles.spinner}></div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.header}>
                        <div className={styles.iconWrapper}>
                            <i className="fas fa-clipboard-check"></i>
                        </div>
                        <h1 className={styles.title}>Health Questionnaire</h1>
                        <p className={styles.subtitle}>
                            Select any health conditions or dietary restrictions that apply to you. 
                            We'll use this to filter meals that are safe for you.
                        </p>
                    </div>

                    {error && (
                        <div className={styles.error}>
                            <i className="fas fa-exclamation-circle"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.conditionsGrid}>
                            {restrictions.map(restriction => (
                                <label 
                                    key={restriction._id} 
                                    className={`${styles.conditionCard} ${selectedConditions.includes(restriction._id) ? styles.selected : ''}`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedConditions.includes(restriction._id)}
                                        onChange={() => handleConditionChange(restriction._id)}
                                        className={styles.checkbox}
                                    />
                                    <div className={styles.checkIcon}>
                                        <i className="fas fa-check"></i>
                                    </div>
                                    <div className={styles.conditionContent}>
                                        <h4 className={styles.conditionName}>{restriction.name}</h4>
                                        {restriction.description && (
                                            <p className={styles.conditionDesc}>{restriction.description}</p>
                                        )}
                                    </div>
                                </label>
                            ))}
                        </div>

                        {selectedConditions.length > 0 && (
                            <div className={styles.selectionInfo}>
                                <i className="fas fa-info-circle"></i>
                                <span>You've selected <strong>{selectedConditions.length}</strong> condition(s). Meals with these restrictions will be filtered out.</span>
                            </div>
                        )}

                        <div className={styles.actions}>
                            <button
                                type="button"
                                className={styles.skipBtn}
                                onClick={handleSkip}
                                disabled={saving}
                            >
                                Skip for now
                            </button>
                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={saving}
                            >
                                {saving ? (
                                    <span className={styles.spinnerSmall}></span>
                                ) : (
                                    <>
                                        <span>Save & Continue</span>
                                        <i className="fas fa-arrow-right"></i>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <p className={styles.note}>
                        <i className="fas fa-info-circle"></i>
                        You can always update your health profile later from your profile page.
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Questionnaire;
