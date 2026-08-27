const errorMessage = document.getElementById("error-message");

export const showErrorMessage = message => {
  errorMessage.textContent = message;

  errorMessage.classList.remove("hidden");

  setTimeout(() => {
    errorMessage.classList.add("show");
  }, 10);

  setTimeout(() => {
    errorMessage.classList.remove("show");

    setTimeout(() => {
      errorMessage.classList.add("hidden");
    }, 300);
  }, 3000);
};
