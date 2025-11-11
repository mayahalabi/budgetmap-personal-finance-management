import React, { useState, useEffect } from 'react';
import { useCategories } from '../hooks/useCategories';
import { CategoryForm } from '../components/categories/CategoryForm';
import CategoryTable from '../components/categories/CategoryTable';

import { toast } from "react-toastify";
import Swal from "sweetalert2";

export default function CategoryPage() {
    const {
        categories,
        loading,
        error,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
        searchCategories,
        clearError
    } = useCategories();

    const [showForm, setShowForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const handleCreateCategory = async (categoryData) => {
        try {
            await createCategory(categoryData);

            setShowForm(false);
            toast.success("Category created successfully!");
        } catch {
            toast.success("Failed to create category!");
        }
    };

    const handleUpdateCategory = async (categoryData) => {
        try {
            await updateCategory(editingCategory.category_id, categoryData);
            setEditingCategory(null);
            setShowForm(false);
            toast.success("Category updated successfully!");
        } catch {
            toast.success("Failed to update category!");
        }
    };

    const handleDeleteCategory = async (id) => {
        const result = await Swal.fire({
            title: "Delete Category?",
            text: "Are you sure you want to delete this category?",
            icon: "warning",

            showCancelButton: true,

            // Button Colors Matching Your Style
            confirmButtonColor: "#86efac",   // light green
            cancelButtonColor: "#fca5a5",    // light red

            // Button text color + rounded corners
            customClass: {
                confirmButton: "swal-confirm-btn",
                cancelButton: "swal-cancel-btn"
            },

            confirmButtonText: "Yes, delete it",
            cancelButtonText: "Cancel",
            reverseButtons: true
        });

        if (result.isConfirmed) {
            try {
                await deleteCategory(id);
                toast.success("Category deleted successfully.");
            } catch (err) {
                toast.error("Failed to delete category! (Associated with tranasction)");
            }
        }
    };


    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim()) {
            searchCategories(query);
        } else {
            fetchCategories();
        }
    };

    const handleEditCategory = (category) => {
        setEditingCategory(category);
        setShowForm(true);
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingCategory(null);
    };

    return (
        <div className="Categories-page">
            <div className="page-header">
                <h1>Category Management</h1>
                <button className="add-btn" onClick={() => setShowForm(true)}>
                    + Add Category
                </button>
            </div>

            {error && (
                <div className="alert alert-danger">
                    <p>{error}</p>
                    <button className="btn btn-sm btn-outline-danger" onClick={clearError}>
                        Dismiss
                    </button>
                </div>
            )}

            <div className="search-bar-container">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search categories"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>
            </div>


            {/* ✅ MODAL WINDOW */}
            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-window">
                        <h2>{editingCategory ? "Edit Category" : "Add New Category"}</h2>

                        <CategoryForm
                            category={editingCategory}
                            onSubmit={
                                editingCategory ? handleUpdateCategory : handleCreateCategory
                            }
                            onCancel={handleCancelForm}
                            loading={loading}
                        />

                    </div>
                </div>
            )}

            <div className="categories-section">
                <h2>Categories ({categories.length})</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <CategoryTable
                        categories={categories}
                        onEdit={handleEditCategory}
                        onDelete={handleDeleteCategory}
                    />
                )}
            </div>
        </div>
    );
}



