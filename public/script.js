const BASE_URL = "http://localhost:3000";

async function signup() {
  const username = document.getElementById("username").value.trim();
  const gmail = document.getElementById("gmail").value.trim();
  const usn = document.getElementById("usn").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !gmail || !usn || !phone || !password) {
    alert("All fields are required");
    return;
  }

  const response = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, gmail, usn, phone, password }),
  });

  const data = await response.json();
  alert(data.message);

  if (response.ok) {
    window.location.href = "index.html";
  }
}

async function login() {
  const loginId = document.getElementById("loginId").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!loginId || !password) {
    alert("Enter your login details");
    return;
  }

  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ loginId, password }),
  });

  const data = await response.json();
  alert(data.message);

  if (response.ok) {
    console.log("User:", data.user);
  }
}
