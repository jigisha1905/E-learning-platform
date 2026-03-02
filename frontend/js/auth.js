// ✅ Get User ID
function getUserId() {
    return localStorage.getItem("userId");
}

// ✅ Get Token
function getToken() {
    return localStorage.getItem("token");
}

// ✅ Get User Name
function getUserName() {
    return localStorage.getItem("userName");
}

// ✅ Check Login (PROTECT PAGES)
function checkAuth() {
    const token = getToken();
    const userId = getUserId();

    if (!token || !userId) {
        alert("⚠️ Please login first!");
        window.location.href = "index.html";
    }
}

// ✅ Logout
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

    window.location.href = "index.html";
}