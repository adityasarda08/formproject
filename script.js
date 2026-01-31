let isEmailValid = false;
let isPasswordValid = false;

function validateEmail() {
  const email = document.getElementById("email").value;
  const emailMsg = document.getElementById("emailMsg");

  if (email.length > 3 && email.includes("@") && email.includes(".")) {
    emailMsg.textContent = "";
    isEmailValid = true;
  } else {
    emailMsg.textContent = "Invalid email";
    isEmailValid = false;
  }

  checkAllGood();
}

function validatePassword() {
  const password = document.getElementById("password").value;
  const passwordMsg = document.getElementById("passwordMsg");

  if (password.length > 8) {
    passwordMsg.textContent = "";
    isPasswordValid = true;
  } else {
    passwordMsg.textContent = "Password must be more than 8 characters";
    isPasswordValid = false;
  }

  checkAllGood();
}

function checkAllGood() {
  const finalMsg = document.getElementById("finalMsg");

  if (isEmailValid && isPasswordValid) {
    finalMsg.textContent = "All good to go!";
    finalMsg.className = "success";
  } else {
    finalMsg.textContent = "";
  }
}

function handleSubmit(event) {
  event.preventDefault();

  if (isEmailValid && isPasswordValid) {
    const confirmation = confirm("Do you want to submit the form?");

    if (confirmation) {
      alert("Successful signup!");
    } else {
      document.getElementById("email").value = "";
      document.getElementById("password").value = "";
      document.getElementById("finalMsg").textContent = "";
    }
  } else {
    alert("Please fix the errors before submitting");
  }
}
