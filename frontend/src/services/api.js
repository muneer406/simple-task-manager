const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const handleResponse = async (response) => {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || "Request failed");
    }

    return data;
};

export const getTasks = async () => {
    const response = await fetch(`${API_BASE_URL}/tasks`);
    return handleResponse(response);
};

export const createTask = async (title) => {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
    });

    return handleResponse(response);
};

export const toggleTask = async (id, completed) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed })
    });

    return handleResponse(response);
};

export const deleteTask = async (id) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: "DELETE"
    });

    return handleResponse(response);
};

export const updateTaskTitle = async (id, title) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}/title`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
    });

    return handleResponse(response);
};
