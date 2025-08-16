document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("errorMsg");
    errorMsg.textContent = "";

    try {
        const response = await fetch("http://localhost:8080/api/v1/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, password })
        });

        // Log status and raw response text
        console.log("Status code:", response.status);
        const rawText = await response.text();
        console.log("Raw response:", rawText);

        // Try to parse JSON (only if it is JSON)
        let data;
        try {
            data = JSON.parse(rawText);
        } catch {
            data = null;
        }

        if (response.ok && data && data.token) {
            localStorage.setItem("token", data.token);
            window.location.href = "dashboard.html"; // Change to your dashboard page
        } else {
            errorMsg.textContent = data?.message || "Login failed";
        }
    } catch (error) {
        console.error("Error:", error);
        errorMsg.textContent = "Error: Failed to fetch";
    }
});
