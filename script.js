let prompt = document.querySelector("#prompt");
let chatContainer = document.querySelector(".chat-container");
let image = document.querySelector("#image img");
let imagebtn = document.querySelector("#image");
let imageinput = document.querySelector("#imageinput");

// https://api.groq.com/openai/v1/chat/completions
const API_URL = "";
//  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
const GROQ_KEY = "Bearer";

let user = {
  message: null,
  file: {
    mime_type: null,
    data: null,
  },
};

async function generateResponse(aiChatBox) {
  let text = aiChatBox.querySelector(".ai-chat-area");

  let requestOption = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": GROQ_KEY
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "user", content: user.message }
      ]
    }),
  };

  try {
    let response = await fetch(API_URL, requestOption);
    let data = await response.json();

    if (!response.ok) {
      let errorMsg = data.error?.message || "Unknown API error";
      let errorCode = data.error?.code || response.status;

      if (errorCode === 429) {
        text.innerHTML = "Rate limit hit — wait a moment and try again.";
      } else {
        text.innerHTML = `API Error ${errorCode}: ${errorMsg}`;
      }
      return;
    }

    if (!data.choices || !data.choices[0]) {
      text.innerHTML = "No response from AI. Try again.";
      return;
    }

    let apiResponse = data.choices[0].message.content.trim();
    text.innerHTML = apiResponse;

  } catch (error) {
    console.error(error);
    text.innerHTML = "Something went wrong: " + error.message;
  } finally {
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
    user.file = { mime_type: null, data: null };
  }
}

function createChatBox(html, classes) {
  let div = document.createElement("div");
  div.innerHTML = html;
  div.classList.add(classes);
  return div;
}

function handleChatResponse(userMessage) {
  if (!userMessage.trim()) return;

  user.message = userMessage;
  let html = `<img src="user.png" alt="user" id="userImage" width="50">
            <div class="user-chat-area">
                ${user.message}
                ${user.file.data
                  ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />`
                  : ""}
            </div>`;
  prompt.value = "";

  let userChatBox = createChatBox(html, "user-chat-box");
  chatContainer.appendChild(userChatBox);
  chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });

  setTimeout(() => {
    let html = `<img src="ai.avif" alt="ai" id="aiImage" width="70">
            <div class="ai-chat-area">
                <img src="loading.gif" alt="" class="load" width="50px">
            </div>`;
    let aiChatBox = createChatBox(html, "ai-chat-box");
    chatContainer.appendChild(aiChatBox);
    generateResponse(aiChatBox);
  }, 600);
}

prompt.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    handleChatResponse(prompt.value);
  }
});

imageinput.addEventListener("change", () => {
  const file = imageinput.files[0];
  if (!file) return;
  let reader = new FileReader();
  reader.onload = (e) => {
    let base64string = e.target.result.split(",")[1];
    user.file = { mime_type: file.type, data: base64string };
    image.src = e.target.result;
    image.classList.add("choose");
  };
  reader.readAsDataURL(file);
});

imagebtn.addEventListener("click", () => {
  imagebtn.querySelector("input").click();
});






























