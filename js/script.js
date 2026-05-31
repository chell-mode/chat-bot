const messages = document.getElementById("messages");
const input = document.getElementById("input");
const send = document.getElementById("send");

let step = "wait_start";
let userName = "";
let numA = 0;
let numB = 0;

function addMessage(text, sender) {
  const row = document.createElement("div");
  row.className = "message message-" + sender;

  const avatar = document.createElement("img");
  avatar.className = "avatar";
  if (sender === "bot") {
    avatar.src = "img/bot_avatar.png";
  } else {
    avatar.src = "img/user_avatar.png";
  }

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerText = text;

  row.appendChild(avatar);
  row.appendChild(bubble);

  messages.insertBefore(row, messages.firstChild);
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "message message-bot";

  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = "img/bot_avatar.png";

  const bubble = document.createElement("div");
  bubble.className = "bubble dots";
  bubble.innerHTML = "<span></span><span></span><span></span>";

  row.appendChild(avatar);
  row.appendChild(bubble);

  messages.insertBefore(row, messages.firstChild);
  return row;
}

function botSay(text) {
  const typing = showTyping();
  setTimeout(function () {
    typing.remove();
    addMessage(text, "bot");
  }, 700);
}

function calc(a, b, op) {
  let result;
  switch (op) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      if (b === 0) {
        return "на ноль делить нельзя";
      }
      result = a / b;
      break;
  }
  return result;
}

function handleCommand(text) {
  text = text.trim();

  if (text === "/stop") {
    step = "wait_start";
    botSay("Всего доброго, если хочешь поговорить пиши /start");
    return;
  }

  if (text === "/start") {
    step = "name";
    botSay("Привет, меня зовут Чат-бот, а как зовут тебя?");
    return;
  }

  switch (step) {
    case "wait_start":
      botSay("Введите команду /start, для начала общения");
      break;

    case "name":
      if (text.indexOf("/name:") === 0) {
        userName = text.slice(6).trim();
        step = "numbers";
        botSay(
          "Привет " +
            userName +
            ", приятно познакомится. Я умею считать, введи числа которые надо посчитать",
        );
      } else {
        botSay("Я не понимаю, введите другую команду!");
      }
      break;

    case "numbers":
      if (text.indexOf("/number:") === 0) {
        const parts = text.slice(8).split(",");
        numA = Number(parts[0]);
        numB = Number(parts[1]);
        if (parts.length === 2 && !isNaN(numA) && !isNaN(numB)) {
          step = "action";
          botSay("Выберите действие, введите один из знаков: -, +, *, /");
        } else {
          botSay("Введите два числа в формате /number: 7, 9");
        }
      } else {
        botSay("Я не понимаю, введите другую команду!");
      }
      break;

    case "action":
      if (text === "+" || text === "-" || text === "*" || text === "/") {
        const result = calc(numA, numB, text);
        step = "numbers";
        botSay(
          "Результат: " + result + ". Введи новые числа командой /number:",
        );
      } else {
        botSay("Я не понимаю, введите другую команду!");
      }
      break;
  }
}

function sendMessage() {
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  addMessage(text, "user");
  input.value = "";
  send.disabled = true;
  send.classList.remove("active");
  handleCommand(text);
}

input.addEventListener("input", function () {
  if (input.value.trim().length > 0) {
    send.disabled = false;
    send.classList.add("active");
  } else {
    send.disabled = true;
    send.classList.remove("active");
  }
});

send.addEventListener("click", function () {
  sendMessage();
});

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
