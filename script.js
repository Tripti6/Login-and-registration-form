// LOGIN HANDLER
const loginForm = document.querySelector("#userLogin");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const enteredUser = document.querySelector("#loginUser").value.trim();
  const enteredPass = document.querySelector("#loginPass").value.trim();

  if (!enteredUser || !enteredPass) {
    showMessage("Please enter both username and password");
    return;
  }

  // Temporary static credentials (demo purpose)
  const demoUser = "admin";
  const demoPass = "password";

  if (enteredUser === demoUser && enteredPass === demoPass) {
    showMessage("Login successful 🎉");
    loginForm.reset();
  } else {
    showMessage("Incorrect username or password ❌");
  }
});


// REGISTRATION HANDLER
const registerForm = document.querySelector("#userRegister");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newUser = document.querySelector("#signupUser").value.trim();
  const newEmail = document.querySelector("#signupEmail").value.trim();
  const newPass = document.querySelector("#signupPass").value;
  const confirmPass = document.querySelector("#signupConfirm").value;

  if (!newUser || !newEmail || !newPass || !confirmPass) {
    showMessage("All fields are required");
    return;
  }

  if (newPass.length < 6) {
    showMessage("Password must be at least 6 characters");
    return;
  }

  if (newPass !== confirmPass) {
    showMessage("Passwords do not match");
    return;
  }

  showMessage("Registration completed successfully ✅");
  registerForm.reset();
});


// COMMON ALERT FUNCTION
function showMessage(text) {
  alert(text);
}
