import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Footer from '../../components/Footer/Footer';
import styles from './ManageMeals.module.css';

const ManageMeals = () => {
    const [meals, setMeals] = useState([]);
    const [categories, setCategories] = useState([]);
    const [restrictions, setRestrictions] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingMeal, setEditingMeal] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        restrictions: []
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [mealsRes, categoriesRes, restrictionsRes] = await Promise.all([
                api.get('/meals'),
                api.get('/categories'),
                api.get('/restrictions')
            ]);
            setMeals(mealsRes.data.data || []);
            setCategories(categoriesRes.data.data || []);
            setRestrictions(restrictionsRes.data.data || []);
        } catch (err) {
            setError('Failed to load data. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            category: '',
            restrictions: []
        });
        setEditingMeal(null);
        setShowForm(false);
    };

    const handleEdit = (meal) => {
        setEditingMeal(meal);
        setFormData({
            title: meal.title,
            description: meal.description,
            category: meal.category?._id || '',
            restrictions: meal.restrictions?.map(r => r._id) || []
        });
        setShowForm(true);
        window.scrollTo(0, 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        try {
            if (editingMeal) {
                await api.put(`/meals/${editingMeal._id}`, formData);
                setSuccess('Meal updated successfully!');
            } else {
                await api.post('/meals', formData);
                setSuccess('Meal created successfully!');
            }
            await fetchData();
            resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save meal. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (mealId) => {
        if (!window.confirm('Are you sure you want to delete this meal?')) return;

        try {
            await api.delete(`/meals/${mealId}`);
            setSuccess('Meal deleted successfully!');
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete meal.');
        }
    };

    const handleRestrictionChange = (restrictionId) => {
        setFormData(prev => {
            const current = prev.restrictions;
            if (current.includes(restrictionId)) {
                return { ...prev, restrictions: current.filter(id => id !== restrictionId) };
            } else {
                return { ...prev, restrictions: [...current, restrictionId] };
            }
        });
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Manage Meals</h1>
                        <p className={styles.subtitle}>Add, edit, or remove meals from the catalog</p>
                    </div>
                    <Link to="/admin" className={styles.backBtn}>
                        <i className="fas fa-arrow-left"></i>
                        Back to Dashboard
                    </Link>
                </div>

                {error && (
                    <div className={styles.alertError}>
                        <i className="fas fa-exclamation-circle"></i>
                        <span>{error}</span>
                    </div>
                )}

                {success && (
                    <div className={styles.alertSuccess}>
                        <i className="fas fa-check-circle"></i>
                        <span>{success}</span>
                    </div>
                )}

                {!showForm && (
                    <button className={styles.addBtn} onClick={() => setShowForm(true)}>
                        <i className="fas fa-plus"></i>
                        Add New Meal
                    </button>
                )}

                {showForm && (
                    <div className={styles.formCard}>
                        <h3 className={styles.formTitle}>
                            {editingMeal ? 'Edit Meal' : 'Add New Meal'}
                        </h3>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGrid}>
                                <div className={styles.inputGroup}>
                                    <label>Meal Title *</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Category *</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat._id} value={cat._id}>{cat.title}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Description *</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    rows="3"
                                    required
                                ></textarea>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Health Restrictions (Not safe for)</label>
                                <div className={styles.restrictionsGrid}>
                                    {restrictions.map(restriction => (
                                        <label key={restriction._id} className={styles.checkboxLabel}>
                                            <input
                                                type="checkbox"
                                                checked={formData.restrictions.includes(restriction._id)}
                                                onChange={() => handleRestrictionChange(restriction._id)}
                                            />
                                            <span>{restriction.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <div className={styles.formActions}>
                                <button type="submit" className={styles.saveBtn} disabled={saving}>
                                    {saving ? <span className={styles.spinnerSmall}></span> : 'Save Meal'}
                                </button>
                                <button type="button" className={styles.cancelBtn} onClick={resetForm}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading ? (
                    <div className={styles.loading}>
                        <div className={styles.spinner}></div>
                    </div>
                ) : (
                    <div className={styles.tableCard}>
                        <h3 className={styles.tableTitle}>All Meals ({meals.length})</h3>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Category</th>
                                        <th>Restrictions</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {meals.map(meal => (
                                        <tr key={meal._id}>
                                            <td>{meal.title}</td>
                                            <td>
                                                <span className={styles.categoryTag}>{meal.category?.title}</span>
                                            </td>
                                            <td>
                                                {meal.restrictions?.length > 0 ? (
                                                    <span className={styles.restrictionTag}>
                                                        {meal.restrictions.length} restriction(s)
                                                    </span>
                                                ) : (
                                                    <span className={styles.noneTag}>None</span>
                                                )}
                                            </td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <button 
                                                        className={styles.editBtn}
                                                        onClick={() => handleEdit(meal)}
                                                    >
                                                        <i className="fas fa-pencil"></i>
                                                    </button>
                                                    <button 
                                                        className={styles.deleteBtn}
                                                        onClick={() => handleDelete(meal._id)}
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default ManageMeals;
