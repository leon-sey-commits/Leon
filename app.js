const conversation = document.querySelector("#conversation");
const form = document.querySelector("#message-form");
const input = document.querySelector("#message-input");
const topicButtons = [...document.querySelectorAll(".topic-chip")];

const topics = {
  everyday: {
    name: "everyday life",
    questions: [
      "What is one small thing that made you smile today?",
      "What do you like to do when you have a free afternoon?",
      "What is something new you would like to learn?"
    ]
  },
  travel: {
    name: "travel",
    questions: [
      "If you could visit any city this year, where would you go?",
      "Tell me about a place you have enjoyed visiting.",
      "What do you usually pack first for a trip?"
    ]
  },
  food: {
    name: "food",
    questions: [
      "What is a meal you could happily eat every week?",
      "What dish from your culture would you recommend to a visitor?",
      "Do you prefer cooking at home or trying a new restaurant?"
    ]
  },
  favorites: {
    name: "your favorites",
    questions: [
      "What is a book, film, or song you love, and why?",
      "What is your favorite way to spend a weekend?",
      "Who is someone you admire?"
    ]
  }
};

let activeTopic = "everyday";
let questionIndex = 0;

function addMessage(text, kind, extra = "") {
  const message = document.createElement("div");
  message.className = `message ${kind}-message`;

  if (kind === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "L";
    message.append(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";

  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  content.append(paragraph);

  if (extra) {
    const note = document.createElement("p");
    note.className = extra.startsWith("A more natural way") ? "correction" : "prompt";
    note.textContent = extra;
    content.append(note);
  }

  message.append(content);
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
}

function polish(text) {
  let corrected = text.trim().replace(/\s+/g, " ");
  corrected = corrected.replace(/\bi\b/g, "I");
  corrected = corrected.replace(/\bi'm\b/gi, "I'm");
  corrected = corrected.replace(/\bi've\b/gi, "I've");
  corrected = corrected.replace(/\bi'll\b/gi, "I'll");
  corrected = corrected.replace(/\bi'd\b/gi, "I'd");
  corrected = corrected.replace(/\s+([,.!?])/g, "$1");
  corrected = corrected.replace(/([.!?])(?=\S)/g, "$1 ");
  if (corrected && !/[.!?]$/.test(corrected)) corrected += ".";

  const rules = [
    [/\bI am agree\b/i, "I agree"],
    [/\bI have (\d+) years old\b/i, "I am $1 years old"],
    [/\bI have (\d+) years\b/i, "I am $1 years old"],
    [/\bI went to home\b/i, "I went home"],
    [/\bYesterday I go\b/i, "Yesterday I went"],
    [/\b(he|she|it) go\b/i, "$1 goes"],
    [/\b(he|she|it) like\b/i, "$1 likes"],
    [/\b(he|she|it) have\b/i, "$1 has"],
    [/\bI didn't went\b/i, "I didn't go"],
    [/\bmore better\b/i, "better"],
    [/\bpeople is\b/i, "people are"],
    [/\bI very like\b/i, "I really like"]
  ];

  for (const [pattern, replacement] of rules) {
    if (pattern.test(corrected)) {
      corrected = corrected.replace(pattern, replacement);
      return { corrected, changed: true };
    }
  }
  return { corrected, changed: false };
}

function nextQuestion() {
  const questions = topics[activeTopic].questions;
  const question = questions[questionIndex % questions.length];
  questionIndex += 1;
  return question;
}

function replyTo(text) {
  const result = polish(text);
  const lower = text.toLowerCase();
  const correction = result.changed
    ? `A more natural way to say that: “${result.corrected}”`
    : "";
  let response;

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/i.test(text)) {
    response = "Hi! It’s nice to meet you. I’m Little Talk, and I’ll chat with you in English.";
  } else if (/^(who are you|what is your name|what's your name)\b/i.test(text)) {
    response = "I’m Little Talk, your private English conversation partner.";
  } else if (/how (are|r) you\b/i.test(lower)) {
    response = "I’m doing well, thanks for asking! How are you feeling today?";
  } else if (/^(i am|i'm|i feel) (good|great|well|happy|tired|sad|okay|fine)\b/i.test(text)) {
    const feeling = lower.match(/(good|great|well|happy|tired|sad|okay|fine)/)?.[1];
    response = feeling
      ? `I’m glad you shared that. Being ${feeling} is a good thing to talk about.`
      : "Thanks for telling me how you feel.";
  } else if (/^(where are you|where do you live)\b/i.test(lower)) {
    response = "I live inside this app, so we can practice together anywhere.";
  } else if (/^(can you|could you|please)\b/i.test(lower)) {
    response = "I can help you practice this idea in simple English. Tell me what you want to say.";
  } else if (/what (can|do) you (do|know)\b/i.test(lower)) {
    response = "We can practice everyday conversation, travel, food, favorites, or I can help correct a sentence.";
  } else if (/\b(help|don't know|not sure)\b/i.test(lower)) {
    response = "No worries—take your time. A short answer is enough to keep practicing.";
  } else if (/^(thank|thanks)\b/i.test(lower)) {
    response = "You’re welcome! I enjoy practicing with you.";
  } else if (/[\u003f]$/.test(text.trim())) {
    response = "That is a thoughtful question. I can help you answer it or turn it into a natural English sentence.";
  } else if (/^(yes|yeah|sure|yep)\b/i.test(lower)) {
    response = "Great. Let’s keep the conversation going.";
  } else if (/^(no|nope|not really)\b/i.test(lower)) {
    response = "That’s fine. We can change the topic or try a different question.";
  } else if (/\b(love|enjoy|like)\b/i.test(lower)) {
    response = "That sounds meaningful to you. What do you like most about it?";
  } else if (/\b(hate|don't like|dislike)\b/i.test(lower)) {
    response = "I understand. What would you prefer instead?";
  } else if (/\b(my name is|i'm called|i am)\b/i.test(lower)) {
    const nameMatch = text.match(/\b(?:my name is|i'm called|i am)\s+([A-Za-z]+)/i);
    if (nameMatch) {
      response = `Nice to meet you, ${nameMatch[1]}! I’ll remember your name during this conversation.`;
    } else {
      response = "Nice to meet you. Tell me a little more about yourself.";
    }
  } else if (/\b(travel|trip|flight|hotel|city|country)\b/i.test(lower)) {
    response = "Travel gives us lots to discuss. Where would you like to go next?";
  } else if (/\b(food|eat|meal|cook|restaurant)\b/i.test(lower)) {
    response = "Food is a great conversation topic. What is a dish you really enjoy?";
  } else if (/\b(work|job|school|study)\b/i.test(lower)) {
    response = "That sounds important in your daily life. What do you enjoy most about it?";
  } else {
    const openers = [
      "That sounds interesting.",
      "Thanks for sharing that with me.",
      "I like hearing your perspective.",
      "You’re expressing yourself clearly."
    ];
    response = openers[(text.length + questionIndex) % openers.length];
  }

  window.setTimeout(() => {
    addMessage(response, "bot", correction || nextQuestion());
  }, 350);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  replyTo(text);
  input.focus();
});

topicButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeTopic = button.dataset.topic;
    questionIndex = 0;
    topicButtons.forEach((item) => item.classList.toggle("selected", item === button));
    addMessage(`Let's talk about ${topics[activeTopic].name}.`, "bot", nextQuestion());
  });
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline support could not be enabled:", error);
    });
  });
}
