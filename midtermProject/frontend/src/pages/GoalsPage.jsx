import React, { useState, useEffect } from 'react';
import { useGoals } from '../hooks/useGoals';
import { GoalForm } from '../components/goals/GoalForm';
import GoalTable from '../components/goals/GoalTable';

import { toast } from "react-toastify";
import Swal from "sweetalert2";

export default function GoalsPage() {
    const {
        goals,
        loading,
        error,
        fetchGoals,
        createGoal,
        updateGoal,
        deleteGoal,
        searchGoals,
        clearError
    } = useGoals();

    const [showForm, setShowForm] = useState(false);
    const [editingGoal, setEditingGoal] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // ✅ Load goals on mount
    useEffect(() => {
        fetchGoals();
    }, [fetchGoals]);

    // ✅ Handle create
    const handleCreateGoal = async (goalData) => {
        try {
            await createGoal(goalData);
            setShowForm(false);
            toast.success("Goal added successfully!");
            // alert('Goal added successfully!');
        } catch {
            toast.success("Failed to add goal!");
            // alert('Failed to add goal!');
        }
    };

    // ✅ Handle update
    const handleUpdateGoal = async (goalData) => {
        try {
            await updateGoal(editingGoal.goal_id, goalData);
            await fetchGoals();
            setEditingGoal(null);
            setShowForm(false);
            toast.success("Goal updated successfully!");
            // alert('Goal updated successfully!');
        } catch {
            toast.success("Failed to update goal!");
            // alert('Failed to update goal!');
        }
    };

    const handleDeleteGoal = async (id) => {
        const result = await Swal.fire({
            title: "Delete Goal?",
            text: "Are you sure you want to delete this goal?",
            icon: "warning",

            showCancelButton: true,

            // ✅ Button Colors Matching Your Style
            confirmButtonColor: "#86efac",   // light green
            cancelButtonColor: "#fca5a5",    // light red

            // ✅ Button text color + rounded corners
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
                await deleteGoal(id);
                toast.success("Goal deleted successfully!");
            } catch (err) {
                toast.error("Failed to delete goal!");
            }
        }
    };

    // ✅ Handle search
    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim()) {
            searchGoals(query);
        } else {
            fetchGoals();
        }
    };

    return (
        <div className="Goals-page">

            {/* HEADER */}
            <div className="page-header">
                <h1>Goals</h1>
                <button className="add-btn" onClick={() => setShowForm(true)}>
                    + Add Goal
                </button>
            </div>

            {/* ERROR ALERT */}
            {error && (
                <div className="alert alert-danger">
                    <p>{error}</p>
                    <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={clearError}
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* SEARCH BAR */}
            <div className="search-bar-container">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search goals"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            {/* ✅ MODAL FORM */}
            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-window">
                        <h2>{editingGoal ? 'Edit Goal' : 'Add New Goal'}</h2>

                        <GoalForm
                            goal={editingGoal}
                            onSubmit={editingGoal ? handleUpdateGoal : handleCreateGoal}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingGoal(null);
                            }}
                            loading={loading}
                        />
                    </div>
                </div>
            )}

            {/* ✅ GOALS TABLE */}
            <div className="goals-section">
                <h2>Goals ({goals.length})</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <GoalTable
                        goals={goals}
                        onEdit={(g) => {
                            setEditingGoal(g);
                            setShowForm(true);
                        }}
                        onDelete={handleDeleteGoal}
                    />
                )}
            </div>
        </div>
    );
}
