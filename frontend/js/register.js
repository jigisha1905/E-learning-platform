const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.name.value;   // ✅ FIXED
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    // validation
    if (password !== confirmPassword) {
        alert("Passwords do not match ❌");
        return;
    }

    try {
        const res = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password, confirmPassword })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Registration Successful 🎉");
            window.location.href = "login.html";
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.log(error);
        alert("Server error ❌");
    }
});
