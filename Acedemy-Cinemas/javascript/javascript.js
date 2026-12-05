//Initialize pop-overs
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');

popoverTriggerList.forEach(function (element) {
    var imgSrc = element.getAttribute('data-bs-image');
    var content = "<img class='star-rating' src='" + imgSrc + "'>";
    new bootstrap.Popover(element, {
        content: content,
        html: true,
        trigger: 'hover'
    });
});

//Initialize toast
const toastElList = document.querySelectorAll('.toast');
const toastList = [...toastElList].map(toastEl => bootstrap.Toast.getOrCreateInstance(toastEl));

//Function to display toast with selected options
function displaySelectedMovieOptions() {
    var movieSelect = document.getElementById('movieSelect');
    var timeSelect = document.getElementById('timeSelect');
    var quantity = Number(document.getElementById('quantity').value);
    var message;

    //Index 0 is the "Select movie" / "Select time" placeholder option
    if (movieSelect.selectedIndex === 0 || timeSelect.selectedIndex === 0) {
        message = "Please select a movie and a show time.";
    } else if (quantity < 1) {
        message = "Please select at least 1 ticket.";
    } else {
        var movie = movieSelect.options[movieSelect.selectedIndex].text;
        var time = timeSelect.options[timeSelect.selectedIndex].text;
        message = "Purchase confirmed for: " + movie + "\nTime: " + time + "\nTickets: " + quantity;
    }

    //Display toast
    var toastBody = document.getElementById('toastBody');
    toastBody.textContent = message;
    //Reuses the toast created above instead of making a second one
    var toast = bootstrap.Toast.getOrCreateInstance(document.getElementById('toastDisplay'));
    toast.show();
}

function buyTickets() {
    displaySelectedMovieOptions();
}