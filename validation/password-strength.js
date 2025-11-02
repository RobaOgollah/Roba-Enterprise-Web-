document.getElementById("password").addEventListener("keyup", checkPasswordStrength);

function checkPasswordStrength() {
    var password =document.getElementById("password").value;
    var passwordStrength = document.getElementById("password-strength");

    //check pasword strength using a simple criterion (8 characters with at least one digit and one letter)
    if(password.length< 8 || !/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
        passwordStrength.innerHTML = "Password must be at least 8 characters long and include both letters and digits.";
        passwordStrength.style.color="red";

    }
    else
{
    passwordStrength.innerHTML ="Strong Password!";
    passwordStrength.style.color= "green";
    
}
}
const passwordInput = document.getElementById("password");
const strengthBar = document.querySelector(".indicator-bar");
const strengthLabel = document.querySelector(".indicator-label");

passwordInput.addEventListener("input", updateStrengthIndicator);

function updateStrengthIndicator() {
    const password = passwordInput.value;
    const strength = calculatePasswordStrength(password);

    strengthBar.style.width = '${strength *20}%';

    if (strenth<3){
        strengthLabel.textContent = "Weak";
    }else if(strength<4){
        strengthLabel.textContent = "fair"

    }else if(strength<5){
        strengthLabel.textContent = "Good"
    }else{
        strengthLabel.textContent = "Strong"
    }
}

function calculatePasswordStrength(password){
    // implement your password strength calculations here
    // for example, count the number of characters and types used
    // and return a value between 0 and 5.
    // you can use regular expression and other techniques.

    return Math.min(password.length/4,5);
}

const sigInForm = document.querySelector("form");
const errorMessage = document.querySelector(".error-message");

signInForm.addEventListener("submit",(event) =>){
    event.preventDefault();
    //check login credentials and display error message if needed
    if(/* Login failed */) {
        errorMessage.style.display= "block";
    }
}
const sigInForm = document.querySelector("form");
const successMessage = form.querySelector(".success-message");

form.addEventListener("submit", (event) =>{
    event.preventDefault();
    // Handle form submission and display success message
    if(/* form submission successful*/){
        successMessage.style.display ="block";
    }
})