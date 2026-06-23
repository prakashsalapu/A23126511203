import axios from "axios";

const LOG_API =
  import.meta.env.VITE_LOG_API;

const ACCESS_TOKEN =
  import.meta.env.VITE_ACCESS_TOKEN;

export const Log = async (
  stack,
  level,
  packageName,
  message
) => {
  try {
    const response = await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Logging Failed:",
      error.response?.data || error.message
    );
  }
};