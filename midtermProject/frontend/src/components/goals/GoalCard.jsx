import React from "react";

/**
 * GoalCard
 * --------
 * Displays a single financial goal in a card layout.
 *
 * Features:
 *   • Calculates progress toward target amount
 *   • Formats target date for display
 *   • Shows progress bar + amounts
 *   • Provides Edit and Delete buttons
 *
 * Props:
 *   - goal: the goal object to display
 *   - onEdit(goal): edit handler
 *   - onDelete(id): delete handler
 */

export default function GoalCard({ goal, onEdit, onDelete }) {

  // % progress, max 100
  const progress =
    goal.target_amount > 0
      ? Math.min((goal.current_amount / goal.target_amount) * 100, 100)
      : 0;

  // Format date for display
  const formattedDate = new Date(goal.target_date).toLocaleDateString();

  return (
    <div style={styles.card}>
      
      {/* Title + date */}
      <div style={styles.header}>
        <h3 style={styles.title}>{goal.title}</h3>
        <span style={styles.date}>🎯 {formattedDate}</span>
      </div>

      {/* Progress Bar */}
      <div style={styles.progressSection}>
        <div style={styles.progressContainer}>
          <div
            style={{
              ...styles.progressBar,
              width: `${progress}%`,
              backgroundColor:
                progress >= 100
                  ? "#16a34a" // green -> goal reached
                  : progress > 60
                    ? "#facc15" // yellow -> getting close
                    : "#22c55e", // fresh green
            }}
          />
        </div>
        <span style={styles.progressText}>{Math.round(progress)}%</span>
      </div>

      {/* Current + Target */}
      <div style={styles.amounts}>
        <p style={styles.amountText}>
          <strong>Current:</strong> ${Number(goal.current_amount).toFixed(2)}
        </p>
        <p style={styles.amountText}>
          <strong>Target:</strong> ${Number(goal.target_amount).toFixed(2)}
        </p>
      </div>

      {/* Buttons */}
      <div style={styles.actions}>
        <button onClick={() => onEdit(goal)} style={styles.editButton}>
          Edit
        </button>
        <button onClick={() => onDelete(goal.goal_id)} style={styles.deleteButton}>
          Delete
        </button>
      </div>
    </div>
  );
}

// Styles
const styles = {
  card: {
    backgroundColor: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "1.8rem",
    width: "100%",
    maxWidth: "480px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
  },
  title: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#111827",
    margin: 0,
  },
  date: {
    fontSize: "0.95rem",
    color: "#6b7280",
  },
  progressSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "1rem",
  },
  progressContainer: {
    flex: 1,
    height: "8px",
    backgroundColor: "#e5e7eb",
    borderRadius: "10px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: "10px",
    transition: "width 0.3s ease",
  },
  progressText: {
    fontWeight: "600",
    color: "#374151",
  },
  amounts: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1.2rem",
  },
  amountText: {
    margin: 0,
    fontSize: "1rem",
    color: "#111827",
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginTop: "0.5rem",
  },
  editButton: {
    backgroundColor: "#86efac",
    color: "#065f46",
    border: "none",
    borderRadius: "8px",
    padding: "10px 26px",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.2s",
  },
  deleteButton: {
    backgroundColor: "#fca5a5",
    color: "#7f1d1d",
    border: "none",
    borderRadius: "8px",
    padding: "10px 26px",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.2s",
  },
};
