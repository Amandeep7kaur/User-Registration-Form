// import {countryCodes} from "./areaCodes.js";
// countryCodes();
// console.log(countryCodes);
// console.log(cCodes[0]);

function populateDays(daysInMonth) {
  const daySelect = document.getElementById("day");
  const selectedDay = daySelect.value;
  daySelect.innerHTML = '<option value="">Day</option>';
  for (let i = 1; i <= daysInMonth; i++) {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    daySelect.appendChild(option);
  }

  if (selectedDay <= daysInMonth) {
    daySelect.value = selectedDay;
  }
}

function populateMonths() {
  const monthSelect = document.getElementById("month");
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  for (let i = 0; i < 12; i++) {
    let option = document.createElement("option");
    option.value = i + 1;
    option.textContent = months[i];
    monthSelect.appendChild(option);
  }
}

function populateYears() {
  const yearSelect = document.getElementById("year");
  const currentYear = new Date().getFullYear();

  for (let i = 1960; i <= currentYear; i++) {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    yearSelect.appendChild(option);
  }
}

function validateBirth() {
  const daySelect = document.getElementById("day");
  const monthSelect = document.getElementById("month");
  const yearSelect = document.getElementById("year");
  const errorBirthdate = document.getElementById("errorBirthdate");

  const day = daySelect.value;
  const month = monthSelect.value;
  const year = yearSelect.value;
  errorBirthdate.textContent = "";

  if (!month && !year) return;

  if (month || year) {
    const daysInMonth = new Date(year, month, 0).getDate(); //kine din is month ch
    console.log("daysInmonth", daysInMonth);
    populateDays(daysInMonth);
  }

  const userDate = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (userDate > today) {
    errorBirthdate.textContent =
      "Sorry, you cannot set a future date as birthdate.";
    return false;
  } else if (!day || !month || !year) {
    errorBirthdate.textContent = "Please fill in your complete birthdate.";
    return false;
  } else {
    errorBirthdate.textContent = "";
    return true;
  }
}

populateDays(31);
populateMonths();
populateYears();

function validateName() {
  let userName = document.getElementById("userName").value;
  let nameError = document.getElementById("error-name");
  nameError.textContent = "";

  if (userName === "") {
    nameError.textContent = "userName cannot be empty";

    return false;
  }
  if (/\d/.test(userName)) {
    nameError.textContent = "numbers not allowed";

    return false;
  }
  if (!/^[A-Za-z ]{2,40}$/.test(userName)) {
    nameError.textContent =
      " enter correct regex(,no special characters,no symbols,no spaces around.)";

    return false;
  } else {
    nameError.textContent = "";
    return true;
  }
}

function validateNumber() {
  const canadianAreaCodes = [
    "204",
    "226",
    "236",
    "249",
    "250",
    "289",
    "306",
    "343",
    "365",
    "387",
    "403",
    "416",
    "418",
    "431",
    "437",
    "438",
    "450",
    "506",
    "514",
    "519",
    "579",
    "581",
    "587",
    "600",
    "604",
    "613",
    "639",
    "647",
    "705",
    "709",
    "742",
    "778",
    "780",
    "782",
    "807",
    "819",
    "825",
    "867",
    "873",
    "902",
    "905",
  ];

  let userNumber = document.getElementById("telephone");
  let userInput = userNumber.value.replace(/\D/g, "");
  let formattedPhone = "";

  if (userInput.length > 0) {
    formattedPhone = "(" + userInput.substring(0, 3);
  }
  if (userInput.length > 3) {
    formattedPhone += ") " + userInput.substring(3, 6);
  }
  if (userInput.length > 6) {
    formattedPhone += "-" + userInput.substring(6, 10);
  }

  userNumber.value = formattedPhone;

  let numberError = document.getElementById("error-mobile");
  numberError.textContent = "";

  if (userInput.length === 10) {
    let areaCode = userInput.substring(0, 3);
    if (canadianAreaCodes.includes(areaCode)) {
      numberError.textContent = "";

      return true;
    } else {
      numberError.textContent =
        "Invalid Canadian telephone number (wrong area code).";

      return false;
    }
  }
}

function validateEmail() {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let userEmail = document.getElementById("email").value;
  let emailError = document.getElementById("error-email");
  emailError.textContent = "";
  if (userEmail === "") {
    emailError.textContent = "email canot be empty";

    return false;
  }
  if (!regex.test(userEmail)) {
    emailError.textContent =
      "sorry,this email address is not valid. please try again";

    return false;
  } else {
    return true;
  }
}
function validatePass() {
  const regex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
  let userPass = document.getElementById("password").value;
  let passError = document.getElementById("error-userPass");
  passError.textContent = "";
  if (userPass === "") {
    passError.textContent = "password cannot be empty";

    return false;
  }
  if (userPass.length < 8) {
    passError.textContent = "password length should be min 8";

    return false;
  }
  if (!regex.test(userPass)) {
    passError.textContent = "password must contain (a-z),(A-Z),(0-9)";

    return false;
  } else {
    return true;
  }
}

function validateCnfirmPass() {
  let confirmPass = document.getElementById("confirmpass").value;
  let userPass = document.getElementById("password").value;
  let confirmPassError = document.getElementById("error-confirmpass");

  confirmPassError.textContent = "";

  if (confirmPass !== userPass) {
    confirmPassError.textContent = "password do not match";

    return false;
  } else {
    return true;
  }
}

function resetPopUp() {
  const resetAll = setTimeout(() => {
    let msgContainer = document.getElementsByClassName("accountSuccess")[0]; //becoz returns all classlist so to access [0]
    msgContainer.style.display = "none";
  }, 3000);
}
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();

  let isNameValid = validateName();
  let isNumberValid = validateNumber();
  let isBirthValid = validateBirth();
  let isEmailValid = validateEmail();
  let isPassValid = validatePass();
  let isConfirmPassValid = validateCnfirmPass();

  let msgContainer = document.getElementsByClassName("accountSuccess")[0];
  console.log(msgContainer);
  let message = document.getElementById("msg");
  let messageImg = document.getElementById("imgMsg");

  if (
    isNameValid &&
    isNumberValid &&
    isBirthValid &&
    isEmailValid &&
    isPassValid &&
    isConfirmPassValid
  ) {
    // alert("Form submitted successfully!");

    let userName = document.getElementById("userName").value;
    let userNumber = document.getElementById("telephone").value;
    let userEmail = document.getElementById("email").value;
    let userPass = document.getElementById("password").value;
    let confirmPass = document.getElementById("confirmpass").value;
    let dateOfBirth = document.getElementById("day").value;
    let monthOfBirth = document.getElementById("month").value;
    let yearOfBirth = document.getElementById("year").value;

    const userData = {
      userName: userName,
      mobile: userNumber,
      Email: userEmail,
      password: userPass,
      confirmedpass: confirmPass,
      userDateOfBirth: dateOfBirth,
      userMonthOfBirth: monthOfBirth,
      userYearOfBirth: yearOfBirth,
    };

    // alert("data stored in object");

    let previousData = localStorage.getItem("userData");
    let userArrayOfObject = previousData ? JSON.parse(previousData) : [];

    userArrayOfObject.push(userData);

    localStorage.setItem("userData", JSON.stringify(userArrayOfObject));
    // alert("data sent to local storage  success");

    let userDataObject = JSON.parse(localStorage.getItem("userData"));

    if (userDataObject) {
      console.log("all data", userDataObject);
    }

    message.innerHTML = "User account successfully created.";
    messageImg.src = "./tick.png";
    msgContainer.style.backgroundColor = "#C0FFC0";
    msgContainer.style.display = "block";

    resetPopUp();
    form.reset();
  } else {
    message.innerHTML = "There was an error creating the account.";
    msgContainer.style.backgroundColor = "#FFC0C0";
    messageImg.src = "./cross.png";
    msgContainer.style.display = "block";
    resetPopUp();
  }
});

function clearForm() {
  const errorMessages = document.querySelectorAll(".error,errorBirthdate");

  errorMessages.forEach((span) => {
    span.textContent = "";
    form.reset();
  });
}
