function validateForm(e) {
  var userEmail = document.getElementById("email").value;
  var userPassword = document.getElementById("password").value;
  var emailError = document.getElementById("emailError");
  var passwordError = document.getElementById("passwordError");

  emailError.innerHTML = "";
  passwordError.innerHTML = "";

  var valid = true;

  var emailPattern = new RegExp("^[a-zA-Z0-9._]+@[a-zA-Z]+\\.[a-zA-Z]+$");
  var passwordPattern = new RegExp("^.{8,}$");

  if (userEmail == "") {
    emailError.innerHTML = "Email is required";
    valid = false;
  }
  if (userEmail != "" && !emailPattern.test(userEmail)) {
    emailError.innerHTML = "Not a valid email";
    valid = false;
  }
  if (userPassword == "") {
    passwordError.innerHTML = "Password is required";
    valid = false;
  }
  if (userPassword != "" && !passwordPattern.test(userPassword)) {
    passwordError.innerHTML = "Password must be at least 8 characters";
    valid = false;
  }

  if (valid) {
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
  }

  if (!valid) {
    e.preventDefault();
  }
}
