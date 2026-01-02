function checkTextValue(formElem, labelId) {
  if (formElem.value.trim() === "") {
    labelId.classList.add("error-value");
    return false;
  } else {
    labelId.classList.remove("error-value");
    return true;
  }
}

const form = document.getElementById("word-frequency-form");
const text = document.getElementById("text");
const text_label = document.getElementById("text-label");
const spinner = document.getElementById("word-frequency-result-spinner");
const result_text = document.getElementById("word-frequency-result-text");
const text_clear = document.querySelector("#text-clear");
text_clear.addEventListener("click", clearResult);
let wordFrequencyWorker;

form.addEventListener("submit", formSubmit);

function formSubmit(e) {
  e.preventDefault();
  const textCheck = checkTextValue(text, text_label);

  if (textCheck) {
    result_text.innerText = "Wait...";
    spinner.classList.remove("hidden");

    wordFrequencyWorker = new Worker(
      new URL("./wordFrequencyWorker.js", import.meta.url),
      { type: "module" }
    );
    wordFrequencyWorker.onmessage = (e) => {
      if (e.data === undefined) return;
      spinner.classList.add("hidden");

      result_text.innerText = `Word frequency list: ${e.data.join("")}`;
    };
    wordFrequencyWorker.postMessage(text.value);
  }
}

function clearResult() {
  wordFrequencyWorker.terminate();
  text.value = "";
  result_text.innerText = "";
  spinner.classList.add("hidden");
}
