
const form = document.querySelector(".main");

const nameInput = document.querySelector(".name");
const emailInput = document.querySelector(".email");
const passwordInput = document.querySelector(".password");
const ageInput = document.querySelector(".age");
const dobInput = document.querySelector(".dob");
const interviewInput = document.querySelector(".interview");
const courseInput = document.querySelector("#course");
const addressInput = document.querySelector("#address");

const fileInput = document.querySelector(".file");
const uploadButton = document.querySelector(".upload");
const uploadText = document.querySelector(".uploadText");

const termsInput = document.querySelector("#terms");
const studentContainer = document.querySelector(".card");

const nameRegex = /^[A-Za-z ]{3,40}$/;
const emailRegex =/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
const passwordRegex =/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;


let students = [];

uploadButton.addEventListener("click", function (event) {
    event.preventDefault();
    fileInput.click();
});

fileInput.addEventListener("change", function () {
    console.dir(fileInput)
    if (fileInput.files.length > 0) {
        const fileName = fileInput.files[0].name;

        uploadText.textContent = fileName;
    } else {
        uploadText.textContent = "No photo uploaded";
    }
});




form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    let isValid = true;

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const age = Number(ageInput.value);
    const dob = dobInput.value;
    const interviewTime = interviewInput.value;
    const course = courseInput.value;
    const address = addressInput.value.trim();
    const photo = fileInput.files[0];
    const selectedGender = document.querySelector('input[name="gender"]:checked');
    const selectedSkillInputs = document.querySelectorAll('.option input[type="checkbox"]:checked:not(#terms)');

    const selectedSkills = [];

    selectedSkillInputs.forEach(function (skill) {
        selectedSkills.push(skill.value);
    });



    if (!nameRegex.test(fullName)) {
        showError("nameError","Name should contain only letters and spaces.");
        isValid = false;
    }

    if (!emailRegex.test(email)) {
        showError("emailError","Please enter a valid email."
        );
        isValid = false;
    }

    if (!passwordRegex.test(password)) {
        showError("passwordError","Password must contain 8 characters, uppercase, lowercase and a number.");
        isValid = false;
    }

    if (!ageInput.value || age < 15 || age > 60) {
        showError("ageError", "Age must be between 15 and 60.");
        isValid = false;
    }

    if (dob === "") {
        showError("dobError","Please select your date of birth.");
        isValid = false;
    }

    if (interviewTime === "") {
        showError("timeError","Please select an interview time.");
        isValid = false;
    }


    if (!selectedGender) {
        showError("genderError","Please select a gender.");
        isValid = false;
    }

    if (course === "" || course === "Select a course") {
        showError("courseError","Please select a course.");
        isValid = false;
    }

    if (address.length < 10) {
        showError("addressError","Address must contain at least 10 characters.");
        isValid = false;
    }
    if (selectedSkills.length === 0) {
        showError("skillError", "Please select at least one skill.");
        isValid = false;
    }

    if (!photo) {
        showError( "photoError", "Please select a student photo.");
        isValid = false;
    }

    if (!termsInput.checked) {
        showError("termsError", "Please agree to the terms and conditions.");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    const student = {
        name: fullName,
        email: email,
        password: password,
        age: age,
        dob: dob,
        time: interviewTime,
        gender: selectedGender.value,
        course: course,
        address: address,
        skills: selectedSkills,
        image: URL.createObjectURL(photo)
    };

    students.push(student);
    console.log(students);
    displayStudents();
    form.reset();
    uploadText.textContent = "";
});


function showError(id, message) {
    const errorMessage = document.querySelector(`#${id}`);
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.color = "red";
    }
}


function clearError() {
    const allErrors = document.querySelectorAll("small");
    allErrors.forEach(function (error) {
        error.textContent = "";
    });
}


function displayStudents() {
    studentContainer.innerHTML = "";
    students.forEach(function (student, index) {

        const studentCard = document.createElement("div");
        studentCard.classList.add("student_card");
        const imageContainer = document.createElement("div");
        imageContainer.classList.add("image");
        const image = document.createElement("img");
        image.classList.add("student-photo");
        image.src = student.image;
        image.alt = student.name;
        imageContainer.appendChild(image);

        const studentName = document.createElement("h3");
        studentName.textContent = student.name;

        const studentEmail = document.createElement("p");
        studentEmail.innerHTML = `
            <strong>Email:</strong> ${student.email}
        `;

        const studentAge = document.createElement("p");
        studentAge.innerHTML = `
            <strong>Age:</strong> ${student.age}
        `;

        const studentDob = document.createElement("p");
        studentDob.innerHTML = `
            <strong>DOB:</strong> ${student.dob}
        `;

        const studentInterviewTime = document.createElement("p");
        studentInterviewTime.innerHTML = `
            <strong>Interview Time:</strong> ${student.time}
        `;

        const studentGender = document.createElement("p");
        studentGender.innerHTML = `
            <strong>Gender:</strong> ${student.gender}
        `;

        const studentCourse = document.createElement("p");
        studentCourse.innerHTML = `
            <strong>Course:</strong> ${student.course}
        `;

        const studentAddress = document.createElement("p");
        studentAddress.innerHTML = `
            <strong>Address:</strong> ${student.address}
        `;

        const skillContainer = document.createElement("div");
        skillContainer.classList.add("student-skill");
        student.skills.forEach(function (skill) {
            const singleSkill = document.createElement("div");
            singleSkill.classList.add("inner-skill");
            singleSkill.textContent = skill;
            skillContainer.appendChild(singleSkill);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add("delete");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function () {

            students.splice(index, 1);
            displayStudents();
        });


        studentCard.append(
            imageContainer,
            studentName,
            studentEmail,
            studentAge,
            studentDob,
            studentInterviewTime,
            studentGender,
            studentCourse,
            studentAddress,
            skillContainer,
            deleteButton
        );


        studentContainer.appendChild(studentCard);
        
    });
}