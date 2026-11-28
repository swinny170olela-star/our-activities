
// PROGRAM AND ACTIVITY COUNTS
const programs = document.querySelectorAll("#programs .card");
const activities = document.querySelectorAll(".item");
const events = document.querySelectorAll("#events .card");

const programTotal = document.getElementById("programTotal");
const activityTotal = document.getElementById("activityTotal");
const eventTotal = document.getElementById("eventTotal");
const registrationTotal = document.getElementById("registrationTotal");

if (programTotal) programTotal.textContent = 4;
if (activityTotal) activityTotal.textContent = 8;
if (eventTotal) eventTotal.textContent = 4;


// REGISTRATION STORAGE
let registrations = JSON.parse(
    localStorage.getItem("schoolRegistrations") || "[]"
);

if (registrationTotal) {
    registrationTotal.textContent = registrations.length;
}


// SHOW DETAILS
function showDetails(title, description) {
    const modal = document.getElementById("detailsModal");

    if (!modal) return;

    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent = description;

    modal.style.display = "flex";
}


// CLOSE DETAILS
function closeDetails() {
    const modal = document.getElementById("detailsModal");

    if (modal) {
        modal.style.display = "none";
    }
}


// FILTER ACTIVITIES
function filterItems(category) {
    const items = document.querySelectorAll(".item");

    const search = document.getElementById("searchInput");

    if (search) search.value = "";

    let found = 0;

    items.forEach(function(item) {
        if (category === "all" ||
            item.dataset.category === category) {
            item.style.display = "block";
            found++;
        } else {
            item.style.display = "none";
        }
    });

    const message = document.getElementById("noResults");

    if (message) {
        message.style.display = found === 0 ? "block" : "none";
    }
}


// SEARCH ACTIVITIES
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function() {

        const value = this.value.toLowerCase();

        const items = document.querySelectorAll(".item");

        let found = 0;

        items.forEach(function(item) {
            const text = item.textContent.toLowerCase();

            if (text.includes(value)) {
                item.style.display = "block";
                found++;
            } else {
                item.style.display = "none";
            }
        });

        document.getElementById("noResults").style.display =
            found === 0 ? "block" : "none";
    });
}


// STUDENT REGISTRATION
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();

        const studentClass = document.getElementById("studentClass").value.trim();

        const activity = document.getElementById("selectedActivity").value;

        if (!name || !studentClass || !activity) {
            alert("Please complete all fields.");
            return;
        }

        const registration = {
            name: name,
            studentClass: studentClass,
            activity: activity
        };

        registrations.push(registration);

        localStorage.setItem(
            "schoolRegistrations",
            JSON.stringify(registrations)
        );

        const message = document.getElementById("successMessage");

        message.textContent =
            "Thank you " + name + "! Your registration for " +
            activity + " was successful.";

        if (registrationTotal) {
            registrationTotal.textContent = registrations.length;
        }

        registrationForm.reset();
    });
}


// CLOSE POPUP WHEN CLICKING OUTSIDE
window.addEventListener("click", function(event) {

    const modal = document.getElementById("detailsModal");

    if (modal && event.target === modal) {
        closeDetails();
    }

});
