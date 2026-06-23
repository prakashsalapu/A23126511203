import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const data =
          await fetchNotifications();

        setNotifications(
          data.notifications ?? []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const total =
    notifications.length;

  const totalPages = 1;

  return {
    notifications,
    total,
    totalPages,
    loading,
    error,
  };
}