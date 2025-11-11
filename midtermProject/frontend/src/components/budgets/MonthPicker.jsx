import React, { useState } from "react";

/**
 * MonthPicker
 * -----------
 * Custom month selector used for filtering budgets.
 *
 * Features:
 *   • Navigate previous/next month
 *   • Open dropdown to choose month directly
 *   • Change year inside dropdown
 *
 * Props:
 *   - selectedMonth: string "YYYY-MM"
 *   - onChange(newMonth): called whenever user selects a new month
 */

export default function MonthPicker({ selectedMonth, onChange }) {

    // Controls dropdown visibility
    const [open, setOpen] = useState(false);

    // Extract year + month numbers
    let year = parseInt(selectedMonth.split("-")[0]);
    let month = parseInt(selectedMonth.split("-")[1]);

    // Month labels
    const months = [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ];

    // Go to the previous month
    const handlePrevMonth = () => {
        let y = year;
        let m = month - 1;
        if (m === 0) { y -= 1; m = 12; }
        onChange(`${y}-${String(m).padStart(2, "0")}`);
    };

    // Go to the next month
    const handleNextMonth = () => {
        let y = year;
        let m = month + 1;
        if (m === 13) { y += 1; m = 1; }
        onChange(`${y}-${String(m).padStart(2, "0")}`);
    };

    // Choose month from dropdown
    const handleMonthClick = (mIndex) => {
        const newMonth = String(mIndex + 1).padStart(2, "0");
        onChange(`${year}-${newMonth}`);
        setOpen(false);
    };

    // Change year (inside dropdown)
    const handlePrevYear = () => {
        onChange(`${year - 1}-${String(month).padStart(2, "0")}`);
    };

    const handleNextYear = () => {
        onChange(`${year + 1}-${String(month).padStart(2, "0")}`);
    };

    return (
        <div className="month-picker-wrapper">
            {/* Header with prev/next month */}
            <div className="month-header">
                <button className="nav-btn" onClick={handlePrevMonth}>‹</button>

                <span className="month-display" onClick={() => setOpen(!open)}>
                    {new Date(selectedMonth + "-01").toLocaleString("default", {
                        month: "long",
                        year: "numeric",
                    })}
                </span>

                <button className="nav-btn" onClick={handleNextMonth}>›</button>
            </div>

            {/* Dropdown for selecting month + year */}
            {open && (
                <div className="month-dropdown">

                    {/* ✅ Year navigation */}
                    <div className="year-nav">
                        <button className="year-btn" onClick={handlePrevYear}>‹</button>
                        <span className="dropdown-year">{year}</span>
                        <button className="year-btn" onClick={handleNextYear}>›</button>
                    </div>

                    <div className="month-grid">
                        {months.map((m, i) => (
                            <div
                                key={i}
                                className={
                                    i + 1 === month
                                        ? "month-cell selected"
                                        : "month-cell"
                                }
                                onClick={() => handleMonthClick(i)}
                            >
                                {m}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
