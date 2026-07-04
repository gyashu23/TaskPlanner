let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    let task = taskInput.value.trim();
    if (task === "") {
        alert("Please enter a task");
        return;
    }
    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <button class="delete">Delete</button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
    li.querySelector(".delete").addEventListener("click", function () {
        li.remove();
    });
});

// ------- Contact Form Validation -------

let form = document.getElementById("contactForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let namePattern = /^[a-zA-Z\s]+$/;

    if (name === "") {
    alert("Please enter your name.");
    return;
    }

    if (!namePattern.test(name)) {
        alert("Please enter a valid name.");
        return;
    }

    if (email === "") {
    alert("Please enter your email.");
    return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email.");
        return;
    }

    if (message === "") {
        alert("Please enter your message.");
        return;
    }
    alert("Message sent successfully!");
    form.reset();
});