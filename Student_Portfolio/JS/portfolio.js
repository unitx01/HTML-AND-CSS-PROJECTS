/***** GREETING *****/
// This function shows a greeting based on the time of day
function showGreeting() {
    // getHours() returns the current hour from 0 (midnight) to 23 (11 PM)
    var hour = new Date().getHours();
    var greeting;

    if (hour < 12) {
        greeting = "Good morning!";
    } else if (hour < 18) {
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
    }

    document.getElementById("Greeting").innerHTML = greeting;
}

// Runs the greeting function when the page loads
showGreeting();


/***** NAVBAR *****/
// This function highlights the navbar link for the section currently on screen
function highlightNavbar() {
    var links = document.querySelectorAll(".Navbar a");
    var currentSection = "Home";

    // Loops through each navbar link and checks how far down the page its section is
    for (var i = 0; i < links.length; i++) {
        // The link's href is "#About", so slice(1) removes the "#" to get the id "About"
        var sectionId = links[i].getAttribute("href").slice(1);
        var section = document.getElementById(sectionId);

        // If the page has been scrolled past the top of this section, it becomes the current section
        // (100 pixels are subtracted to make up for the height of the navbar)
        if (window.scrollY >= section.offsetTop - 100) {
            currentSection = sectionId;
        }
    }

    // When the page is scrolled all the way to the bottom, highlight Contact,
    // since the last section can be too short to reach the top of the screen
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        currentSection = "Contact";
    }

    // Removes the "active" class from every link, then adds it to the current section's link
    for (var j = 0; j < links.length; j++) {
        links[j].classList.remove("active");
        if (links[j].getAttribute("href") === "#" + currentSection) {
            links[j].classList.add("active");
        }
    }
}

// Runs the highlightNavbar function every time the page is scrolled
window.addEventListener("scroll", highlightNavbar);


/***** CONTACT FORM *****/
// This function checks the contact form before it is sent
function checkForm(event) {
    var name = document.getElementById("Name").value.trim(); // trim() removes extra spaces
    var email = document.getElementById("Email").value.trim();
    var message = document.getElementById("Message").value.trim();
    var formMessage = document.getElementById("Form_Message");

    // If any box is empty, stop the form from sending and show an error
    if (name === "" || email === "" || message === "") {
        event.preventDefault(); // Stops the form from being submitted
        formMessage.innerHTML = "Please fill out your name, email, and message.";
        formMessage.className = "Error_Message";
    }
    // If the email is missing an "@" or a ".", stop the form and show an error
    else if (!email.includes("@") || !email.includes(".")) {
        event.preventDefault();
        formMessage.innerHTML = "Please enter a valid email address.";
        formMessage.className = "Error_Message";
    }
    // Otherwise, let the form send and thank the user by name
    else {
        formMessage.innerHTML = "Thanks, " + name + "! Sending your message...";
        formMessage.className = "Success_Message";
    }
}

// Runs the checkForm function when the submit button is clicked
document.getElementById("Contact_Form").addEventListener("submit", checkForm);
