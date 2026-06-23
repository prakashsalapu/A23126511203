    import axios from "axios";

    const LOG_API =
    "http://4.224.186.213/evaluation-service/logs";

    export const Log = async (
    stack,
    level,
    packageName,
    message,
    token
    ) => {
    console.log("TOKEN:", token);

    try {
        const response = await axios.post(
        LOG_API,
        {
            stack,
            level,
            package: packageName,
            message
        },
        {
            headers: {
            Authorization: `Bearer ${token}`
            }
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