// template_fm7ydn9
//service_nh6dncd
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    emailjs.sendForm(
      "service_nh6dncd",   // SERVICE ID
      "template_fm7ydn9",  // TEMPLATE ID
      this
    )
    .then(function () {
      alert("Message sent successfully!");
      form.reset(); // clear form after submit
    })
    .catch(function (error) {
      alert("Failed to send message!");
      console.log(error);
    });
  });
});

