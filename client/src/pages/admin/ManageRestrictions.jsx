import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Footer from '../../components/Footer/Footer';
import styles from './ManageRestrictions.module.css';

const ManageRestrictions = () => {
    const [restrictions, setRestrictions] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingRestriction, setEditingRestriction] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchRestrictions();
    }, []);

    const fetchRestrictions = async () => {
        try {
            setLoading(true);
            const response = await api.get('/restrictions');
            setRestrictions(response.data.data || []);
        } catch (err) {
            setError('Failed to load restrictions. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({ name: '', description: '' });
        setEditingRestriction(null);
        setShowForm(false);
    };

    const handleEdit = (restriction) => {
        setEditingRestriction(restriction);
        setFormData({
            name: restriction.name,
            description: restriction.description || ''
        });
        setShowForm(true);
        window.scrollTo(0, 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            setError('Restriction name is required');
            return;
        }

        setSaving(true);
        setError('');
        setSuccess('');

        try {
            if (editingRestriction) {
                await api.put(`/restrictions/${editingRestriction._id}`, formData);
                setSuccess('Restriction updated successfully!');
            } else {
                await api.post('/restrictions', formData);
                setSuccess('Restriction created successfully!');
            }
            await fetchRestrictions();
            resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save restriction. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (restrictionId) => {
        if (!window.confirm('Are you sure you want to delete this restriction?')) return;

        try {
            await api.delete(`/restrictions/${restrictionId}`);
            setSuccess('Restriction deleted successfully!');
            await fetchRestrictions();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete restriction.');
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Manage Health Restrictions</h1>
                        <p className={styles.subtitle}>Add, edit, or remove health conditions for meal filtering</p>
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
                        Add New Restriction
                    </button>
                )}

                {showForm && (
                    <div className={styles.formCard}>
                        <h3 className={styles.formTitle}>
                            {editingRestriction ? 'Edit Restriction' : 'Add New Restriction'}
                        </h3>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGrid}>
                                <div className={styles.inputGroup}>
                                    <label>Restriction Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        placeholder="e.g., Diabetes, Gluten Intolerance"
                                        required
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Description</label>
                                    <input
                                        type="text"
                                        value={formData.description}
                                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                                        placeholder="Brief description of the condition"
                                    />
                                </div>
                            </div>
                            <div className={styles.formActions}>
                                <button type="submit" className={styles.saveBtn} disabled={saving}>
                                    {saving ? <span className={styles.spinnerSmall}></span> : 'Save Restriction'}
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
                ) : restrictions.length === 0 ? (
                    <div className={styles.empty}>
                        <i className="fas fa-heart-pulse"></i>
                        <p>No restrictions found. Create your first health restriction!</p>
                    </div>
                ) : (
                    <div className={styles.tableCard}>
                        <h3 className={styles.tableTitle}>All Health Restrictions ({restrictions.length})</h3>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Description</th>
                                        <th>Created At</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {restrictions.map((restriction, index) => (
                                        <tr key={restriction._id}>
                                            <td>{index + 1}</td>
                                            <td>
                                                <span className={styles.restrictionTag}>
                                                    <i className="fas fa-exclamation-triangle"></i>
                                                    {restriction.name}
                                                </span>
                                            </td>
                                            <td>{restriction.description || '-'}</td>
                                            <td>{new Date(restriction.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <button 
                                                        className={styles.editBtn}
                                                        onClick={() => handleEdit(restriction)}
                                                    >
                                                        <i className="fas fa-pencil"></i>
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className={styles.deleteBtn}
                                                        onClick={() => handleDelete(restriction._id)}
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

                <div className={styles.infoCard}>
                    <i className="fas fa-info-circle"></i>
                    <p><strong>Note:</strong> Health restrictions are used to filter meals for users with specific conditions. When a user selects a restriction in their profile, meals tagged with that restriction will be hidden from their recommendations.</p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ManageRestrictions;
