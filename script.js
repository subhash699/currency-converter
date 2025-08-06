const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Populate currency dropdowns
async function populateCurrencyList() {
  loading.style.display = "block";
  try {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const data = await res.json();

    const currencies = Object.keys(data.rates);
    currencies.forEach(currency => {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.text = currency;
      fromCurrency.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = currency;
      option2.text = currency;
      toCurrency.appendChild(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  } catch (e) {
    error.textContent = "Failed to load currencies.";
  } finally {
    loading.style.display = "none";
  }
}

// Convert currency
async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!amount || amount <= 0) {
    error.textContent = "Enter a valid amount.";
    return;
  }

  result.textContent = '';
  error.textContent = '';
  loading.style.display = "block";

  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    result.textContent = `${amount} ${from} = ${converted} ${to}`;
  } catch (e) {
    error.textContent = "Conversion failed.";
  } finally {
    loading.style.display = "none";
  }
}

populateCurrencyList();
