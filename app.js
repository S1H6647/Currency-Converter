const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const result = document.querySelector("#resultPara");
const exchangeBtn = document.querySelector("#btn");
const dropdowns = document.querySelectorAll(".dropdown select");
const amount = document.querySelector("input");

// Select element
const fromValue = document.querySelector("#from");
const toValue = document.querySelector("#to");

// Image
const fromImg = document.querySelector("#fromImg");
const toImg = document.querySelector("#toImg");

for (let select of dropdowns) {
    for (currencyCode in countryList) {
        let newOption = document.createElement("option");
        newOption.textContent = currencyCode;
        newOption.value = currencyCode;
        if (select.name === "from" && currencyCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currencyCode === "NPR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (e) => {
        updateFlag(e.target);
    });
}

const updateFlag = (e) => {
    let currencyCode = e.value;
    let countryCode = countryList[currencyCode];
    if (e.name === "from") {
        fromImg.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    } else if (e.name === "to") {
        toImg.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    }
};

exchangeBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    let rawAmount = amount.value;
    let userAmount = Number(rawAmount);
    if (userAmount <= 0 || userAmount == "") {
        amount.value = "1";
        userAmount = amount.value;
    } else if (isNaN(userAmount)) {
        console.log("Not a number");
        alert("Please enter a number!");
        amount.value = "";
    } else console.log("Amount is: ", userAmount);

    let fromCurrencyCode = fromValue.value;
    const URL = `${BASE_URL}/${fromCurrencyCode.toLowerCase()}.json`;
    // console.log(URL);

    let toCurrencyCode = toValue.value;

    let response = await fetch(URL);
    let data = await response.json();

    let convertedCurr =
        data[fromCurrencyCode.toLowerCase()][toCurrencyCode.toLowerCase()];
    // console.log(convertedCurr);

    result.textContent = `${userAmount} ${fromCurrencyCode} = ${(
        convertedCurr * userAmount
    ).toFixed(2)} ${toCurrencyCode}`;
});
