// api.js - Handles API requests with authentication

const BASE_URL = "http://localhost:8080";

// GET request
async function apiGet(endpoint) {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not authenticated. Please login first.");

    const res = await fetch(BASE_URL + endpoint, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

// DELETE request
async function apiDelete(endpoint) {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Not authenticated. Please login first.");

    const res = await fetch(BASE_URL + endpoint, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!res.ok) throw new Error(await res.text());
    return res.json();
}
