export const isPasswordValid = (password) =>
  /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(password);

export const isEmailValid = (email) =>
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

export const isUsernameValid = (username) =>
  /^[0-9A-Za-z]{4,25}$/.test(username);

export const isConfirmed = (password, confirmPassword) =>
  password === confirmPassword;

export const isTermsChecked = (terms) => terms.checked;

export const isAccountSelected = (type) => type.value !== "";

export const validateField = (field, isValid) => {
  if (isValid()) {
    field.classList.add("is-valid");
    field.classList.remove("is-invalid");
  } else {
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
  }
};
