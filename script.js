const sendbutton = document.querySelector(".button-send");
const pageWait = document.querySelector(".pageWait");
const pageExecute = document.querySelector(".pageExecute");
const input = document.querySelector(".input_wait");
const question = [];
const answer = [];

pageWait.style.display = "block";
pageExecute.style.display = "none";

sendbutton.addEventListener("click", () => {
  if (document.querySelector(".textarea-question").value !== "") {
    question.push(document.querySelector(".textarea-question").value);
    answer.push(
      `${document.querySelector(".textarea-question").value}って言ったか？`,
    );
    document.querySelector(".textarea-question").value = "";
    pageExecute.insertAdjacentHTML(
      "beforeend",
      `<h3 class="chat-me">${question[question.length - 1]}</h3>`,
    );
    pageExecute.insertAdjacentHTML(
      "beforeend",
      `<h3 class="chat-gpt">${answer[answer.length - 1]}</h3>`,
    );
    pageWait.style.display = "none";
    pageExecute.style.display = "flex";
    if (input.classList.contains("input_wait")) {
      input.classList.remove("input_wait");
      input.classList.add("input_execute");
    }
  }
});
