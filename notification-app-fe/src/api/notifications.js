import axios from "axios";

const API_URL = import.meta.env.VITE_NOTIFICATIONS_API;
const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export const fetchNotifications = async () => {
  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch notifications:",
      error.response?.data || error.message
    );

    return {
      notifications: [],
    };
  }
};