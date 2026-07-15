// PASSWORD
const PASSWORD = "OpenLockPlease";

// SCREENS
const home = document.getElementById("home");
const dashboard = document.getElementById("dashboard");
const housePage = document.getElementById("housePage");

// BUTTONS
const openBtn = document.getElementById("openBtn");
const lockBtn = document.getElementById("lockBtn");
const unlockBtn = document.getElementById("unlockBtn");
const backBtn = document.getElementById("backBtn");

// HOUSE ELEMENTS
const houseTitle = document.getElementById("houseTitle");
const passwordArea = document.getElementById("passwordArea");
const passwordInput = document.getElementById("password");
const status = document.getElementById("status");

let currentHouse = 1;

// OPEN WEBSITE
openBtn.addEventListener("click", () => {
    home.classList.add("hidden");
    dashboard.classList.remove("hidden");
});

// OPEN HOUSE
document.querySelectorAll(".house").forEach(button => {

    button.addEventListener("click", () => {

        currentHouse = button.dataset.house;

        dashboard.classList.add("hidden");
        housePage.classList.remove("hidden");

        houseTitle.innerText = "🏠 House " + currentHouse;

        passwordArea.classList.add("hidden");

        status.innerText = "";

        passwordInput.value = "";

    });

});

// SHOW PASSWORD BOX
lockBtn.addEventListener("click", () => {

    passwordArea.classList.remove("hidden");

});

// UNLOCK
unlockBtn.addEventListener("click", () => {

    if(passwordInput.value === PASSWORD){

        status.style.color = "#00ff88";
        status.innerHTML =
        "✅ Access Granted<br><br>🔓 House " +
        currentHouse +
        " Unlocked Successfully!";

    }
    else{

        status.style.color = "red";
        status.innerHTML = "❌ Incorrect Password";

    }

});

// BACK
backBtn.addEventListener("click", () => {

    housePage.classList.add("hidden");
    dashboard.classList.remove("hidden");

});
