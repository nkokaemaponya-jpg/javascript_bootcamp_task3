// Fake Database

const studentDatabase = [
    {
        id: 1,
        firstName: "John",
        lastName: "Smith",
        email: "john@gmail.com",
        course: "Information Technology",
        age: 21
    },
    {
        id: 2,
        firstName: "Sarah",
        lastName: "Jones",
        email: "sarah@gmail.com",
        course: "Business Management",
        age: 22
    },
    {
        id: 3,
        firstName: "Michael",
        lastName: "Brown",
        email: "michael@gmail.com",
        course: "Computer Science",
        age: 20
    },
    {
        id: 4,
        firstName: "Emily",
        lastName: "Williams",
        email: "emily@gmail.com",
        course: "Accounting",
        age: 23
    },
    {
        id: 5,
        firstName: "David",
        lastName: "Miller",
        email: "david@gmail.com",
        course: "Networking",
        age: 24
    }
];

function displayStudents() {

    console.log("Loading student records...");

    setTimeout(function () {

        console.log("Student Records:");

        studentDatabase.forEach(function(student) {
            console.log(
                `ID: ${student.id},
                 Name: ${student.firstName} ${student.lastName},
                 Email: ${student.email},
                 Course: ${student.course},
                 Age: ${student.age}`
            );
        });

    }, 3000);
}

displayStudents();

console.log(studentDatabase);

function synchronousDemo() {
    console.log("Step-1 - The function is starting");

    console.log("Step-2 - The Process is in action");

    console.log("Step-3 - The function reached the final stage");
}

synchronousDemo();
 
// Form Validation

const form = document.getElementById("signupForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const terms = document.getElementById("terms");

    const usernameError =
        document.getElementById("usernameError");
    const emailError =
        document.getElementById("emailError");
    const passwordError =
        document.getElementById("passwordError");
    const termsError =
        document.getElementById("termsError");


    let valid = true;

    // Username Validation
    if(username.value.trim() === ""){
        usernameError.textContent =
            "Username is required";
        valid = false;
    }

    // Email Validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim() === ""){
        emailError.textContent =
            "Email is required";
        valid = false;
    }
    else if(!emailPattern.test(email.value)){
        emailError.textContent =
            "Invalid email format";
        valid = false;
    }

    // Password Validation
    if(password.value.length < 8){
        passwordError.textContent =
            "Password must be at least 8 characters";
        valid = false;
    }

    // Terms Validation
    if(!terms.checked){
        termsError.textContent =
            "You must accept the terms";
        valid = false;
    }

    if(valid){
        alert("Signup Successful!");
    }
});


// Countdown Timer

const resendBtn =
    document.getElementById("resendBtn");

let countdown = 10;

const timer = setInterval(function(){

    resendBtn.textContent =
        `Resend Verification (${countdown})`;

    countdown--;

    if(countdown < 0){

        clearInterval(timer);

        resendBtn.disabled = false;

        resendBtn.textContent =
            "Resend Verification";

    }

}, 1000);


// Button Click Event

resendBtn.addEventListener("click", function(){

    alert("Verification Email Sent!");

});