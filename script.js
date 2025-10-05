const base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurrency = document.querySelector("#from-currency");
const toCurrency = document.querySelector("#to-currency");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (let currency_code in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currency_code;
    newOption.value = currency_code;

    if (select.name === "From" && currency_code === "USD") {
      newOption.selected = "selected";
    }
    if (select.name === "to" && currency_code === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

const updateFlag = (element) => {
  let currency_code = element.value;
  let countryCode = countryList[currency_code];
  let imgTag = element.parentElement.querySelector("img");
  imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

btn.addEventListener("click", async (e) => {
  e.preventDefault();
  let amount = document.querySelector(".amount input").value;

  if (amount === "" || amount === "0" || amount < 0) {
    alert("Please enter a valid amount");
    return;
  }

  const fromCurr = fromCurrency.value.toLowerCase();
  const toCurr = toCurrency.value.toLowerCase();
  const url = `${base_url}${fromCurr}.json`;

  const response = await fetch(url);
  const data = await response.json();

  const rate = data[fromCurr][toCurr];
  const finalAmount = (amount * rate).toFixed(2);

  msg.innerText = `${amount} ${fromCurrency.value} = ${finalAmount} ${toCurrency.value}`;
});


















































