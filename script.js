const form = document.getElementById("form");
const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-button");
const messageDiv = document.getElementById("message");

const scriptURL = "https://script.google.com/macros/s/AKfycbx3iFBwsKGWbCexgSb_lyREv7IF6QCvt9CxdSwX95m5HxDmbjc-B-2dh8jh4rfCGFzX/exec";

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitButton.disabled = true;
  submitButton.classList.add("is-loading");
  messageDiv.style.display = "block";
  messageDiv.textContent = "Submitting...";
  messageDiv.style.backgroundColor = "beige";
  messageDiv.style.color = "black";

  try {
    const formData = new FormData(form);
    const response = await fetch(scriptURL, { method: "POST", body: formData });
    const data = await response.json();

    if (data.status === "success") {
      messageDiv.textContent = data.message;
      messageDiv.style.backgroundColor = "#48c78e";
      messageDiv.style.color = "white";
      form.reset();
    } else {
      throw new Error(data.message || "Submission failed");
    }
  } catch (error) {
    messageDiv.textContent = "Error: " + error.message;
    messageDiv.style.backgroundColor = "#f14668";
    messageDiv.style.color = "white";
  } finally {
    submitButton.disabled = false;
    submitButton.classList.remove("is-loading");
    setTimeout(() => {
      messageDiv.style.display = "none";
    }, 4000);
  }
});

cancelButton.addEventListener("click", () => {
  form.reset();
  messageDiv.style.display = "none";
});
