function checkNumberValue(formElem, labelId) {
  if (formElem.value <= 1 || Number.isInteger(formElem.value)) {
    labelId.classList.add("error-value");
    return false;
  } else {
    labelId.classList.remove("error-value");
    return true;
  }
}

const form = document.getElementById("prime-numbers-form");
const prime_number = document.getElementById("prime-number");
const prime_number_label = document.getElementById("prime-number-label");
const prime_number_result_spinner = document.getElementById(
  "prime-number-result-spinner"
);
const prime_number_result_text = document.getElementById(
  "prime-number-result-text"
);
const prime_number_clear = document.querySelector("#prime-number-clear");
prime_number_clear.addEventListener("click", clearResult);
let primeNumbersWorker;

form.addEventListener("submit", formSubmit);

function formSubmit(e) {
  e.preventDefault();
  const numberCheck = checkNumberValue(prime_number, prime_number_label);

  if (numberCheck) {
    prime_number_result_text.innerText = "Wait...";
    prime_number_result_spinner.classList.remove("hidden");

    primeNumbersWorker = new Worker(
      new URL("./primeNumbersWorker.js", import.meta.url),
      { type: "module" }
    );
    primeNumbersWorker.onmessage = (e) => {
      if (e.data === undefined) return;
      prime_number_result_spinner.classList.add("hidden");
      prime_number_result_text.innerText = `Prime numbers list: ${e.data.join(
        "; "
      )}`;
    };
    primeNumbersWorker.postMessage(prime_number.value);
  }
}

function clearResult() {
  primeNumbersWorker.terminate();
  prime_number.value = "";
  prime_number_result_text.innerText = "";
  prime_number_result_spinner.classList.add("hidden");
}
