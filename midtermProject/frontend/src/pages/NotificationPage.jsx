// pages/NotificationPage.jsx
import React from "react";
import NotificationList from "../components/NotificationList";
import { useNotifications } from "../hooks/useNotifications";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

export default function NotificationPage() {
    const {
        notifications,
        loading,
        error,
        deleteNotification,
        markNotificationRead
    } = useNotifications();

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Delete Notification?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#86efac",
            cancelButtonColor: "#fca5a5",
            confirmButtonText: "Yes, delete it"
        });

        if (result.isConfirmed) {
            try {
                await deleteNotification(id);
                toast.success("Notification deleted!");
            } catch {
                toast.error("Failed to delete notification");
            }
        }
    };

    return (
        <div style={styles.page}>
            <h1 style={styles.title}>Notifications</h1>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <NotificationList
                notifications={notifications}
                onDelete={handleDelete}
                onMarkRead={markNotificationRead}
            />
        </div>
    );
}

const styles = {
    page: {
        padding: "2rem",
    },
    title: {
        marginBottom: "1.5rem",
        color: "#046033",
        fontSize: "2rem",
    },
};
