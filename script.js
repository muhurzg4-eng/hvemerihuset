const grid = document.getElementById("grid");
const RESET_HOUR = 4; // 04:00 morning reset
const REFRESH_INTERVAL = 10000; // 10 seconds

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function loadUsers() {
    checkDailyReset();

    const users = getUsers();
    grid.innerHTML = "";

    users.forEach((user, index) => {
        const card = document.createElement("div");
        card.classList.add("person", user.status);

        card.innerHTML = `
            <img src="${user.photo}">
            <div>${user.name}</div>
        `;

        card.addEventListener("click", () => {
            toggleStatus(index);
        });

        grid.appendChild(card);
    });
}

function toggleStatus(index) {
    const users = getUsers();
    users[index].status = users[index].status === "present" ? "absent" : "present";
    saveUsers(users);
    loadUsers();
}

/* ---------------- DAILY RESET ---------------- */

function checkDailyReset() {
    const lastReset = localStorage.getItem("lastResetDate");
    const today = new Date();
    const todayString = today.toDateString();

    if (today.getHours() >= RESET_HOUR && lastReset !== todayString) {
        const users = getUsers();
        users.forEach(user => user.status = "absent");
        saveUsers(users);
        localStorage.setItem("lastResetDate", todayString);
    }
}

/* ---------------- AUTO REFRESH ---------------- */

setInterval(() => {
    loadUsers();
}, REFRESH_INTERVAL);

loadUsers();
window.addEventListener("resize", loadUsers);

