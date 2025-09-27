/*
  main.js - Adds interactivity to the event poster
  - Handles registration button click
  - Shows a modal for registration
*/

document.addEventListener('DOMContentLoaded', function () {
  const ctaButton = document.getElementById('cta-button');
  const modal = document.getElementById('registration-modal');
  const closeBtn = document.getElementById('close-modal');

  ctaButton.addEventListener('click', function (e) {
    e.preventDefault();
    modal.classList.remove('hidden');
  });

  closeBtn.addEventListener('click', function () {
    modal.classList.add('hidden');
  });

  // Optional: Close modal when clicking outside
  window.onclick = function(event) {
    if (event.target == modal) {
      modal.classList.add('hidden');
    }
  }
});
