document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("contactFeedback").textContent =
      "Thank you! This demo form is working, but messages are not sent to a server.";
    this.reset();
  });
