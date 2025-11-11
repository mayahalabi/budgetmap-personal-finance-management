import React, { useState, useEffect } from 'react';
import { useBudgets } from '../hooks/useBudgets';
import { BudgetForm } from '../components/budgets/BudgetForm';
import BudgetTable from '../components/budgets/budgetTable';

import MonthPicker from '../components/budgets/MonthPicker';

import { toast } from "react-toastify";
import Swal from "sweetalert2";

export default function BudgetPage() {
    const {
        budgets,
        loading,
        error,
        fetchBudgets,
        createBudget,
        updateBudget,
        deleteBudget,
        searchBudgets,
        clearError
    } = useBudgets();

    const [showForm, setShowForm] = useState(false);
    const [editingBudget, setEditingBudget] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Selected Month
    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );

    // Load budgets when month changes
    useEffect(() => {
        fetchBudgets(selectedMonth + "-01");
    }, [fetchBudgets, selectedMonth]);

    const handleCreateBudget = async (budgetData) => {
        try {
            await createBudget(budgetData);
            await fetchBudgets();
            setShowForm(false);
            toast.success("Budget created successfully!");
        } catch {
            toast.success("Failed to create budget!");
        }
    };

    const handleUpdateBudget = async (budgetData) => {
        try {
            await updateBudget(editingBudget.budget_id, budgetData);
            await fetchBudgets();
            setEditingBudget(null);
            setShowForm(false);
            toast.success("Budget updated successfully!");
        } catch {
            toast.success("Failed to update budget!");
        }
    };

    const handleDeleteBudget = async (id) => {
        const result = await Swal.fire({
            title: "Delete Budget?",
            text: "Are you sure you want to delete this budget?",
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
            reverseButtons: true // puts cancel first, looks cleaner
        });

        if (result.isConfirmed) {
            try {
                await deleteBudget(id);
                toast.success("Budget deleted successfully.");
            } catch (err) {
                toast.error("Failed to delete budget!");
            }
        }
    };


    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim()) {
            searchBudgets(query, selectedMonth + "-01");
        } else {
            fetchBudgets(selectedMonth + "-01");
        }
    };

    return (
        <div className="Budgets-page">

            {/* HEADER */}
            <div className="page-header">
                <h1>Budgets</h1>
                <button className="add-btn" onClick={() => setShowForm(true)}>
                    + Add Budget
                </button>
            </div>

            {/* ERROR */}
            {error && (
                <div className="alert alert-danger">
                    <p>{error}</p>
                    <button className="btn btn-sm btn-outline-danger" onClick={clearError}>
                        Dismiss
                    </button>
                </div>
            )}

            {/* MONTH PICKER */}
            <div style={{ margin: "20px 0" }}>
                <MonthPicker
                    selectedMonth={selectedMonth}
                    onChange={(newMonth) => setSelectedMonth(newMonth)}
                />
            </div>



            {/* SEARCH BAR */}
            <div className="search-bar-container">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search budgets"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            {/* MODAL FORM */}
            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-window">
                        <h2>{editingBudget ? "Edit Budget" : "Add New Budget"}</h2>

                        <BudgetForm
                            budget={editingBudget}
                            onSubmit={editingBudget ? handleUpdateBudget : handleCreateBudget}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingBudget(null);
                            }}
                            loading={loading}
                        />
                    </div>
                </div>
            )}

            {/* BUDGETS TABLE */}
            <div className="budgets-section">
                <h2>Budgets ({budgets.length})</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <BudgetTable
                        budgets={budgets}
                        onEdit={(b) => {
                            setEditingBudget(b);
                            setShowForm(true);
                        }}
                        onDelete={handleDeleteBudget}
                    />
                )}
            </div>
        </div>
    );
}
