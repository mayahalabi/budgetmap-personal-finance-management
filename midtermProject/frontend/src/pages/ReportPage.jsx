import React, { useState } from "react";

export default function ReportPage() {

    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?.user_id;

    // Default to current month/year
    const now = new Date();
    const [year, setYear] = useState(now.getFullYear());
    const [month, setMonth] = useState(String(now.getMonth() + 1).padStart(2, "0"));

    const handleDownload = () => {
        if (!userId) {
            alert("User not found. Please log in again.");
            return;
        }

        const url = `http://localhost:4000/api/reports/monthly/export/csv?user_id=${userId}&year=${year}&month=${month}`;
        window.open(url, "_blank");
    };

    return (
        <div style={styles.page}>
            <div style={styles.wrapper}>
                <h1 style={styles.title}>Monthly Report</h1>
                <p style={styles.subtitle}>Choose a month to download all your budgets, transactions, and goals.</p>

                {/* Month/Year Select */}
                <div style={styles.selectContainer}>
                    <select
                        style={styles.select}
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                    >
                        <option value="01">January</option>
                        <option value="02">February</option>
                        <option value="03">March</option>
                        <option value="04">April</option>
                        <option value="05">May</option>
                        <option value="06">June</option>
                        <option value="07">July</option>
                        <option value="08">August</option>
                        <option value="09">September</option>
                        <option value="10">October</option>
                        <option value="11">November</option>
                        <option value="12">December</option>
                    </select>

                    <select
                        style={styles.select}
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    >
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                    </select>
                </div>

                {/* Download Button */}
                <button style={styles.downloadButton} onClick={handleDownload}>
                    Download Report CSV
                </button>
            </div>
        </div>
    );
}

const styles = {
    page: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 120px)",
        backgroundColor: "#ffffff",
    },
    wrapper: {
        width: "100%",
        maxWidth: "600px",
        textAlign: "center",
        padding: "2rem",
        backgroundColor: "#f9fafb",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    },
    title: {
        fontSize: "2rem",
        fontWeight: "600",
        color: "#111827",
        marginBottom: "1rem",
    },
    subtitle: {
        fontSize: "1rem",
        color: "#6b7280",
        marginBottom: "2rem",
    },
    selectContainer: {
        display: "flex",
        gap: "1rem",
        justifyContent: "center",
        marginBottom: "2rem",
    },
    select: {
        padding: "0.8rem",
        borderRadius: "6px",
        fontSize: "1rem",
        border: "1px solid #d1d5db",
        backgroundColor: "#ffffff",
        cursor: "pointer",
    },
    downloadButton: {
        backgroundColor: "#00E676",
        color: "#ffffff",
        border: "none",
        borderRadius: "6px",
        padding: "1rem 1.5rem",
        fontSize: "1rem",
        fontWeight: "600",
        cursor: "pointer",
        transition: "background-color 0.3s ease",
    },
};
