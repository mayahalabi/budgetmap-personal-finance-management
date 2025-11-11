import React, { useState, useEffect } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionForm } from '../components/transactions/TransactionForm';
import TransactionTable from '../components/transactions/TransactionTable';

import { toast } from "react-toastify";
import Swal from "sweetalert2";

export default function TransactionPage() {
    const {
        transactions,
        loading,
        error,
        fetchTransactions,
        createTransaction,
        updateTransaction,
        deleteTransaction,
        searchTransactions,
        clearError
    } = useTransactions();

    const [showForm, setShowForm] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    const handleCreateTransaction = async (transactionData) => {
        try {
            await createTransaction(transactionData);
            setShowForm(false);
            toast.success("Transaction created successfully!");
            // alert("Transaction created successfully!");
        } catch {
            toast.success("Failed to create transaction!");
            // alert("Failed to create transaction!");
        }
    };

    const handleUpdateTransaction = async (transactionData) => {
        try {
            await updateTransaction(editingTransaction.transaction_id, transactionData);
            setEditingTransaction(null);
            setShowForm(false);
            toast.success("Transaction updated successfully!");
            // alert("Transaction updated successfully!");
        } catch {
            toast.success("Failed to update transaction!");
            // alert("Failed to update transaction!");
        }
    };


    const handleDeleteTransaction = async (id) => {
        const result = await Swal.fire({
            title: "Delete Transaction?",
            text: "Are you sure you want to delete this transaction?",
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
                await deleteTransaction(id);
                toast.success("Transaction deleted successfully!");
            } catch (err) {
                toast.error("Failed to delete transaction!");
            }
        }
    };

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim()) {
            searchTransactions(query);
        } else {
            fetchTransactions();
        }
    };

    const handleEditTransaction = (transaction) => {
        setEditingTransaction(transaction);
        setShowForm(true);
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingTransaction(null);
    };

    return (
        <div className="transactions-page">
            <div className="page-header">
                <h1>Transaction Management</h1>
                <button className="add-btn" onClick={() => setShowForm(true)}>
                    + Add Transaction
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
                        placeholder="Search transactions"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>
            </div>


            {/* ✅ MODAL WINDOW */}
            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-window">
                        <h2>{editingTransaction ? "Edit Transaction" : "Add New Transaction"}</h2>

                        <TransactionForm
                            transaction={editingTransaction}
                            onSubmit={
                                editingTransaction ? handleUpdateTransaction : handleCreateTransaction
                            }
                            onCancel={handleCancelForm}
                            loading={loading}
                        />

                    </div>
                </div>
            )}

            <div className="transactions-section">
                <h2>Transactions ({transactions.length})</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <TransactionTable
                        transactions={transactions}
                        onEdit={handleEditTransaction}
                        onDelete={handleDeleteTransaction}
                    />
                )}
            </div>
        </div>
    );
}



