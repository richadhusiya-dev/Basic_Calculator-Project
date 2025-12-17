
/* ---------- INPUT / OUTPUT FUNCTIONS ---------- */

function setInput(num) {
  document.querySelector('.input').innerText = num;
}

function getInput() {
  return document.querySelector('.input').innerText;
}

function setOutput(num) {
  num = num.toString();
  if (num.length < 14) {
    document.querySelector('.results').innerText = num;
  } else {
    document.querySelector('.results').innerText = "Error: Too Big";
  }
}

/* ---------- VARIABLES ---------- */

let status = true; // decimal control
let btn = document.querySelectorAll('.btn');

/* ---------- NUMBER BUTTONS ---------- */

for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener('click', function () {

    let input = getInput();

    /* CLEAR */
    if (this.id === "dell") {
      setInput("");
      setOutput("0");
      status = true;
    }

    /* BACKSPACE */
    else if (this.id === "return") {
      if (input.length > 0) {
        input = input.slice(0, -1);
        setInput(input);
      }
    }

    /* DECIMAL */
    else if (this.innerText === ".") {
      if (status) {
        if (input === "" || isNaN(input[input.length - 1])) {
          input += "0.";
        } else {
          input += ".";
        }
        status = false;
        setInput(input);
      }
    }

    /* NUMBERS */
    else {
      if (input.length < 14) {
        input += this.innerText;
        setInput(input);
      }
    }
  });
}

/* ---------- OPERATORS ---------- */

let operator = document.querySelectorAll('.operator');

function getOperator(exp) {
  return exp
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");
}

for (let i = 0; i < operator.length; i++) {
  operator[i].addEventListener('click', function () {

    let input = getInput();
    let last = input[input.length - 1];

    /* EQUAL */
    if (this.id === "=") {

      if (input === "") return;

      if (isNaN(last) && last !== ")") {
        input = input.slice(0, -1);
      }

      try {
        let result = eval(getOperator(input));
        result = Number.isInteger(result) ? result : result.toFixed(1);
        setOutput(result);
      } catch (e) {
        setOutput("Error");
      }
    }

    /* OTHER OPERATORS */
    else {
      if (input === "") return;

      if (isNaN(last) && last !== ".") {
        input = input.slice(0, -1);
      }

      input += this.innerText;
      status = true; // reset decimal for next number
      setInput(input);
    }
  });
}
