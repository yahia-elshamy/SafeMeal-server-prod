import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Footer from '../../components/Footer/Footer';
import styles from './ManageCategories.module.css';

const ManageCategories = () => {
    const [categories, setCategories] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await api.get('/categories');
            setCategories(response.data.data || []);
        } catch (err) {
            setError('Failed to load categories. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setTitle('');
        setEditingCategory(null);
        setShowForm(false);
    };

    const handleEdit = (category) => {
        setEditingCategory(category);
        setTitle(category.title);
        setShowForm(true);
        window.scrollTo(0, 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Category title is required');
            return;
        }

        setSaving(true);
        setError('');
        setSuccess('');

        try {
            if (editingCategory) {
                await api.put(`/categories/${editingCategory._id}`, { title });
                setSuccess('Category updated successfully!');
            } else {
                await api.post('/categories', { title });
                setSuccess('Category created successfully!');
            }
            await fetchCategories();
            resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save category. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (categoryId) => {
        if (!window.confirm('Are you sure you want to delete this category?')) return;

        try {
            await api.delete(`/categories/${categoryId}`);
            setSuccess('Category deleted successfully!');
            await fetchCategories();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete category.');
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Manage Categories</h1>
                        <p className={styles.subtitle}>Add, edit, or remove meal categories</p>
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
                        Add New Category
                    </button>
                )}

                {showForm && (
                    <div className={styles.formCard}>
                        <h3 className={styles.formTitle}>
                            {editingCategory ? 'Edit Category' : 'Add New Category'}
                        </h3>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label>Category Title *</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g., Salads, Soups, Grilled"
                                    required
                                />
                            </div>
                            <div className={styles.formActions}>
                                <button type="submit" className={styles.saveBtn} disabled={saving}>
                                    {saving ? <span className={styles.spinnerSmall}></span> : 'Save Category'}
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
                ) : categories.length === 0 ? (
                    <div className={styles.empty}>
                        <i className="fas fa-folder-open"></i>
                        <p>No categories found. Create your first category!</p>
                    </div>
                ) : (
                    <div className={styles.tableCard}>
                        <h3 className={styles.tableTitle}>All Categories ({categories.length})</h3>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Title</th>
                                        <th>Created At</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.map((category, index) => (
                                        <tr key={category._id}>
                                            <td>{index + 1}</td>
                                            <td>
                                                <span className={styles.categoryTag}>{category.title}</span>
                                            </td>
                                            <td>{new Date(category.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <button 
                                                        className={styles.editBtn}
                                                        onClick={() => handleEdit(category)}
                                                    >
                                                        <i className="fas fa-pencil"></i>
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className={styles.deleteBtn}
                                                        onClick={() => handleDelete(category._id)}
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                        Delete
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

export default ManageCategories;
