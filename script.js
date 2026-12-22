
const form = document.getElementById("decisionForm");

const decisionInput = document.getElementById("decisionInput");
const nameInput = document.getElementById("nameInput");
const dateInput = document.getElementById("dateInput");
const hourInput = document.getElementById("hourInput");

const AMButton = document.getElementById("AMButton");
const PMButton = document.getElementById("PMButton");

const decisionList = document.getElementById("decisionList");

let selectedTime = "AM";

// Select AM or PM

AMButton.addEventListener("click", () => {
    selectedTime = "AM";
    AMButton.classList.add("active");
    PMButton.classList.remove("active");
});

PMButton.addEventListener("click", () => {
    selectedTime = "PM";
    PMButton.classList.add("active");
    AMButton.classList.remove("active");
});

// Add a new decision

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const decision = decisionInput.value.trim();
    const name = nameInput.value.trim();
    const date = dateInput.value;
    const hour = Number(hourInput.value);

    if (!decision || !name || !date || hour < 1 || hour > 12) {
        alert("Please enter valid information.");
        return;
    }

    const formattedDate = date.split("-").reverse().join("/");

    const row = document.createElement("tr");

    const values = [
        decision,
        name,
        formattedDate,
        `${hour} ${selectedTime}`
    ];

    values.forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
        row.remove();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    decisionList.appendChild(row);

    form.reset();

    selectedTime = "AM";
    AMButton.classList.add("active");
    PMButton.classList.remove("active");
});
