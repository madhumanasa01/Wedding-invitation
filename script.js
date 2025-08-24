// Countdown Timer JavaScript
const countdown = () => {
    // The date and time for the countdown
    const weddingDate = new Date('October 11, 2025 00:33:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Calculate time remaining
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result
    document.getElementById('countdown-timer').innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

    // If the countdown is over
    if (distance < 0) {
        clearInterval(x);
        document.getElementById('countdown-timer').innerHTML = "The wedding has begun!";
    }
};

// Update the countdown every 1 second
const x = setInterval(countdown, 1000);

// Initial call to set the timer
countdown();


// JavaScript for custom form submission
const form = document.getElementById('well-wishes-form');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    // This is the key part: submit the data to Google Forms
    fetch('https://docs.google.com/forms/d/e/[YOUR_FORM_ID_HERE]/formResponse', {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
    })
    .then(() => {
        alert('Thank you for your well wishes!');
        form.reset();
    })
    .catch(error => {
        console.error('Submission failed:', error);
        alert('There was an error submitting your wish.');
    });
});