const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const courseCards = document.querySelectorAll(".course-card");
const noResults = document.getElementById("noResults");

const myCourses = document.getElementById("myCourses");

let enrolledCourses =
    JSON.parse(localStorage.getItem("enrolledCourses")) || [];

function filterCourses() {

    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    let visibleCount = 0;

    courseCards.forEach(card => {

        const title = card.querySelector("h3")
            .textContent.toLowerCase();

        const description = card.querySelector("p")
            .textContent.toLowerCase();

        const cardCategory = card.dataset.category;

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            category === "All" || category === cardCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";

}

searchInput.addEventListener("input", filterCourses);

categoryFilter.addEventListener("change", filterCourses);


function saveCourses() {

    localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(enrolledCourses)
    );

}


function renderMyCourses() {

    myCourses.innerHTML = "";

    if (enrolledCourses.length === 0) {

        myCourses.innerHTML =
            '<p class="empty">You haven\'t enrolled in any courses yet.</p>';

        return;
    }

    enrolledCourses.forEach(course => {

        const card = document.createElement("div");

        card.className = "enrolled-card";

        const title = document.createElement("strong");
        title.textContent = "📚 " + course;

        const button = document.createElement("button");
        button.textContent = "Remove";

        button.addEventListener("click", () => {

            enrolledCourses =
                enrolledCourses.filter(item => item !== course);

            saveCourses();
            renderMyCourses();

        });

        card.appendChild(title);
        card.appendChild(button);

        myCourses.appendChild(card);

    });

}


document.querySelectorAll(".enroll-btn").forEach(button => {

    button.addEventListener("click", () => {

        const course = button.dataset.course;

        if (enrolledCourses.includes(course)) {

            alert("You are already enrolled in this course!");

            return;
        }

        enrolledCourses.push(course);

        saveCourses();
        renderMyCourses();

        alert("Successfully enrolled in " + course + "!");

    });

});

renderMyCourses();