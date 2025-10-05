// Select the form
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop page refresh

  // Get input values
  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const phone = form.querySelector("input[type='tel']").value.trim();
  const subject = form.querySelector("input[placeholder='Email Subject']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  // Basic validation
  if (!name || !email || !phone || !subject || !message) {
    alert("⚠️ Please fill out all fields before submitting.");
    return;
  }

  // Optional: Email format check
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("⚠️ Please enter a valid email address.");
    return;
  }

  // Optional: Phone number check (10 digits)
  const phonePattern = /^[0-9]{10}$/;
  if (!phone.match(phonePattern)) {
    alert("⚠️ Please enter a valid 10-digit mobile number.");
    return;
  }

  // If everything is correct
  alert("✅ Thank you " + name + "! Your message has been submitted.");

  // Reset form
  form.reset();
});
