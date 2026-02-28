// Store the conversation history so the AI remembers previous messages
let conversationHistory = [];
let interviewStarted = false;

// This function runs when the user clicks Submit
async function submitResponse() {
  const jobTitle = document.getElementById("jobTitle").value.trim();
  const userInput = document.getElementById("userResponse").value.trim();

  // Make sure the user has entered a job title
  if (!jobTitle) {
    alert("Please enter a job title first!");
    return;
  }

  // Make sure the user has typed a response
  if (!userInput) {
    alert("Please type a response!");
    return;
  }

  // If this is the first message, start the interview
  if (!interviewStarted) {
    interviewStarted = true;
    conversationHistory = [];
  }

  // Display the user's message in the conversation box
  displayMessage("Me", userInput, "user");

  // Clear the response textbox
  document.getElementById("userResponse").value = "";

  // Add the user's message to the conversation history
  conversationHistory.push({
    role: "user",
    content: userInput,
  });

  // Send to backend and get AI response
  try {
    const response = await fetch("http://localhost:3000/api/interview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jobTitle: jobTitle,
        conversation: conversationHistory,
      }),
    });

    const data = await response.json();
    const aiMessage = data.message;

    // Display the AI's response
    displayMessage("Interviewer", aiMessage, "interviewer");

    // Add AI response to conversation history
    conversationHistory.push({
      role: "assistant",
      content: aiMessage,
    });
  } catch (error) {
    displayMessage(
      "Error",
      "Something went wrong. Please make sure the server is running.",
      "interviewer",
    );
  }
}

// This function adds a message to the conversation box
function displayMessage(sender, message, type) {
  const conversationBox = document.getElementById("conversationBox");

  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", type);
  messageDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;

  conversationBox.appendChild(messageDiv);

  // Auto scroll to the latest message
  conversationBox.scrollTop = conversationBox.scrollHeight;
}

// Allow the user to press Enter to submit
document
  .getElementById("userResponse")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      submitResponse();
    }
  });

// Start the interview when the page loads - wait for job title then trigger first message
document.getElementById("jobTitle").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    startInterview();
  }
});

async function startInterview() {
  const jobTitle = document.getElementById("jobTitle").value.trim();

  if (!jobTitle) {
    alert("Please enter a job title!");
    return;
  }

  interviewStarted = true;
  conversationHistory = [];

  try {
    const response = await fetch("http://localhost:3000/api/interview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jobTitle: jobTitle,
        conversation: [],
      }),
    });

    const data = await response.json();
    displayMessage("Interviewer", data.message, "interviewer");

    conversationHistory.push({
      role: "assistant",
      content: data.message,
    });
  } catch (error) {
    displayMessage(
      "Error",
      "Something went wrong. Please make sure the server is running.",
      "interviewer",
    );
  }
}
