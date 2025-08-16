// users.js - Handles CRUD operations for users

const userTable = document.getElementById("userTable");

// Check if user is logged in before loading anything
document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (!token) {
        alert("You must log in first!");
        window.location.href = "index.html"; // Redirect to login
        return;
    }
    loadUsers();
});

// Fetch and display users
async function loadUsers() {
    try {
        const users = await apiGet("/users");
        userTable.innerHTML = "";
        users.forEach(user => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.username}</td>
                <td>${user.fullName}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editUser(${user.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            `;
            userTable.appendChild(row);
        });
    } catch (err) {
        alert("Error loading users: " + err.message);
    }
}

// Delete user
async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
        await apiDelete(`/users/${id}`);
        loadUsers();
    } catch (err) {
        alert(err.message);
    }
}

// Example edit function placeholder
function editUser(id) {
    alert("Edit user ID: " + id);
}
