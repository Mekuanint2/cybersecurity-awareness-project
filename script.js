let passwordInput = document.getElementById("passwordInput");
let result = document.getElementById("result");

passwordInput.addEventListener("input", function () {
  let password = passwordInput.value;

  if (password.length < 6) {
    result.textContent = "Weak password ❌";
    result.style.color = "red";
  } else if (password.length < 10) {
    result.textContent = "Medium password ⚠️";
    result.style.color = "orange";
  } else {
    result.textContent = "Strong password ✅";
    result.style.color = "green";
  }
});
