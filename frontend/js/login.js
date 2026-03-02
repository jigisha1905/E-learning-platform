/*const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.email.value;
    const password = form.password.value;

    try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Login Successful ✅");

            // save token
            localStorage.setItem("token", data.token);

            // redirect
            window.location.href = "dashboard.html";
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.log(error);
        alert("Server error ❌");
    }
});
*/
const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.email.value;
    const password = form.password.value;

    try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Login Successful ✅");

            // ✅ TOKEN
            localStorage.setItem("token", data.token);

            // ✅ SAFE CHECK (IMPORTANT)
            if (data.user && data.user._id) {
                localStorage.setItem("userId", data.user._id);
                localStorage.setItem("userName", data.user.name);
            } else {
                console.error("User data missing:", data);
                alert("Login error: user data not received");
                return;
            }

            // redirect
            window.location.href = "dashboard.html";

        } else {
            alert(data.message || "Login failed");
        }

    } catch (error) {
        console.log(error);
        alert("Server error ❌");
    }
});