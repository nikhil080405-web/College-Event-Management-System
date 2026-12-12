
const events = [
    {
        name: "Technical Fest",
        date: "20 December 2026",
        description: "Explore technology, coding competitions and innovation."
    },
    {
        name: "Cultural Fest",
        date: "22 December 2026",
        description: "Enjoy music, dance and cultural performances."
    },
    {
        name: "Sports Meet",
        date: "25 December 2026",
        description: "Participate in exciting indoor and outdoor games."
    }
];

const eventList = document.getElementById("event-list");
const eventChoice = document.getElementById("event-choice");

// Display events
events.forEach((event) => {
    const card = document.createElement("div");
    card.className = "event-card";

    const heading = document.createElement("h3");
    heading.textContent = event.name;

    const date = document.createElement("p");
    date.textContent = "Date: " + event.date;

    const description = document.createElement("p");
    description.textContent = event.description;

    card.append(heading, date, description);
    eventList.appendChild(card);

    const option = document.createElement("option");
    option.value = event.name;
    option.textContent = event.name;
    eventChoice.appendChild(option);
});

// Handle registration
document.getElementById("registration-form")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("student-name").value.trim();
        const email = document.getElementById("student-email").value.trim();
        const selectedEvent = eventChoice.value;

        if (!name || !email || !selectedEvent) {
            document.getElementById("message").textContent =
                "Please complete all fields.";
            return;
        }

        document.getElementById("message").textContent =
            "Registration successful for " + selectedEvent + "!";

        this.reset();
    });
