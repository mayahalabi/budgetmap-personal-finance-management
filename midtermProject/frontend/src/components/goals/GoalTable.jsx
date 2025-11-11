import React from "react";

/**
 * GoalTable
 * ---------
 * Displays a list of financial goals in card format.
 *
 * Features:
 *   • Shows progress with a dynamic progress bar
 *   • Formats target date + amount values
 *   • Calls onEdit(goal) and onDelete(goal_id)
 *
 * Props:
 *   - goals: array of goal objects
 *   - onEdit(goal): triggered when Edit is clicked
 *   - onDelete(id): triggered when Delete is clicked
 */

export default function GoalTable({ goals, onEdit, onDelete }) {

  // If no data available
  if (!goals || goals.length === 0) {
    return <p>No goals found.</p>;
  }

  return (
    <div style={styles.grid}>
      {goals.map((g) => {
        // Calculate progress percentage safely
        const progress =
          g.target_amount > 0
            ? Math.min((g.current_amount / g.target_amount) * 100, 100)
            : 0;

        // Format date nicely
        const formattedDate = new Date(g.target_date).toLocaleDateString();

        return (
          <div key={g.goal_id} style={styles.card}>

            {/* Title + Target Date */}
            <div style={styles.header}>
              <h3 style={styles.title}>{g.title}</h3>
              <span style={styles.date}>🎯 {formattedDate}</span>
            </div>

            {/* Progress Bar */}
            <div style={styles.progressRow}>
              <div style={styles.progressContainer}>
                <div
                  style={{
                    ...styles.progressBar,
                    width: `${progress}%`,
                    backgroundColor:
                      progress >= 100
                        ? "#16a34a" // green for completed
                        : progress > 60
                          ? "#facc15" // yellow for mid-progress
                          : "#22c55e", // green for low progress
                  }}
                />
              </div>
              <span style={styles.progressText}>{Math.round(progress)}%</span>
            </div>

            {/* Amount Info */}
            <div style={styles.stats}>
              <p style={styles.stat}>
                <strong>Current:</strong> ${Number(g.current_amount).toFixed(2)}
              </p>
              <p style={styles.stat}>
                <strong>Target:</strong> ${Number(g.target_amount).toFixed(2)}
              </p>
            </div>

            {/* Action Buttons */}
            <div style={styles.actions}>
              <button
                onClick={() => onEdit(g)}
                style={styles.editButton}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(g.goal_id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Styles
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "1.5rem",
    marginTop: "1.5rem",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    padding: "1.5rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
  },
  title: {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#111827",
  },
  date: {
    fontSize: "0.9rem",
    color: "#6b7280",
  },
  progressRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "1rem",
  },
  progressContainer: {
    flex: 1,
    height: "6px",
    backgroundColor: "#e5e7eb",
    borderRadius: "5px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: "5px",
    transition: "width 0.3s ease",
  },
  progressText: {
    fontWeight: "500",
    color: "#374151",
  },
  stats: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1rem",
  },
  stat: {
    margin: 0,
    color: "#374151",
    fontSize: "0.95rem",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  editButton: {
    backgroundColor: "#86efac",
    color: "#065f46",
    border: "none",
    borderRadius: "8px",
    padding: "6px 14px",
    marginRight: "6px",
    fontWeight: 500,
    transition: "0.2s",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#fca5a5",
    color: "#7f1d1d",
    border: "none",
    borderRadius: "8px",
    padding: "6px 14px",
    fontWeight: 500,
    transition: "0.2s",
    cursor: "pointer",
  },
};
