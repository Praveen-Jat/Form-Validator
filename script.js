const form = document.getElementById("register-form");
const usernameInp = document.getElementById("username");
const emailInp = document.getElementById("email");
const passwordInp = document.getElementById("password");
const confirmPasswordInp = document.getElementById("confirmPassword");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isRequiredValid = checkRequiredValid([
    usernameInp,
    emailInp,
    passwordInp,
    confirmPasswordInp,
  ]);

  let isFormValid = isRequiredValid;

  if (isRequiredValid) {
    const isUserNameValid = checkLength(usernameInp, 3, 15);
    const isEmailValid = checkEmail(emailInp);
    const isPasswordValid = checkLength(passwordInp, 6, 25);
    const isConfirmPasswordValid = checkPasswordMatch(
      passwordInp,
      confirmPasswordInp
    );

    isFormValid =
      isUserNameValid &&
      isEmailValid &&
      isPasswordValid &&
      isConfirmPasswordValid;
  }

  if (isFormValid) {
    alert("Registration Successful");
    form.reset();
    document.querySelectorAll(".form-group").forEach((group) => {
      group.className = "form-group";
    });
  }
});

function checkLength(usernameInp, min, max) {
  if (usernameInp.value.length < min) {
    showError(
      usernameInp,
      `${formatteFieldInput(usernameInp)} at least ${min} characters`
    );
    return false;
  } else if (usernameInp.value.length > max) {
    showError(
      usernameInp,
      `${formatteFieldInput(usernameInp)} should be less than ${max} characters`
    );
    return false;
  } else {
    showSuccess(usernameInp);
    return true;
  }
}

function checkEmail(email) {
  const emailRegx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailRegx.test(email.value.trim())) {
    showSuccess(email);
    return true;
  } else {
    showError(email, `${formatteFieldInput(email)} is not valid`);
    return false;
  }
}

function checkPasswordMatch(passwordInp, confirmPasswordInp) {
  if (passwordInp.value !== confirmPasswordInp.value) {
    showError(
      confirmPasswordInp,
      `Password do not match`
    );
    return false;
  } 

  return true;
}

function checkRequiredValid(inputArray) {
  let isValid = true;

  inputArray.forEach((input) => {
    if (input.value.trim() === "") {
      showError(input, `${formatteFieldInput(input)} should not be empty`);
      isValid = false;
    }else{
      showSuccess(input);
    }

    
  });

  return isValid;
  
}



function formatteFieldInput(input){
return input.id.charAt(0).toUpperCase() + input.id.slice(1);

}


function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group success";
}

function showError(input, message) {
  const formGroup = input.parentElement;

  formGroup.className = "form-group error";
  const small = formGroup.querySelector("small");

  small.innerText = message;
}
