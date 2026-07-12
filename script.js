function convertCurrency(){

let amount = Number(document.getElementById("amount").value);
let from = document.getElementById("from").value;
let to = document.getElementById("to").value;

let rates = {
USD: 1,
PKR: 285,
EUR: 0.85,
GBP: 0.74
};

let usd = amount / rates[from];
let result = usd * rates[to];

document.getElementById("result").innerHTML =
amount + " " + from + " = " + result.toFixed(2) + " " + to;

}
