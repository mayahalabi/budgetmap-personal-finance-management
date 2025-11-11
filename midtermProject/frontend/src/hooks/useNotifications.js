// hooks/useNotifications.js
import { useState, useEffect, useCallback } from "react";
import { notificationService } from "../services/notificationService";

export function useNotifications() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchNotifications = useCallback(async () => {
        setLoading(true);
        try {
            const data = await notificationService.getAll();
            setNotifications(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteNotification = useCallback(async (id) => {
        await notificationService.delete(id);
        setNotifications(prev => prev.filter(n => n.notification_id !== id));
    }, []);

    const markNotificationRead = useCallback(async (id) => {
        await notificationService.markAsRead(id);
        setNotifications(prev => 
            prev.map(n => 
                n.notification_id === id ? { ...n, read: true } : n
            )
        );
    }, []);

    useEffect(() => {
        fetchNotifications();
    }, [fetchNotifications]);

    return {
        notifications,
        loading,
        error,
        fetchNotifications,
        deleteNotification,
        markNotificationRead
    };
}
