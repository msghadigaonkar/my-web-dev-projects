async function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  const res = await fetch("http://localhost:3000/users");
  const users = await res.json();

  const match = users.find(u => u.email === email && u.password === pass);

  if (match) {
    alert("Login Successful!");
  } else {
    alert("Invalid Email or Password");
  }
}


