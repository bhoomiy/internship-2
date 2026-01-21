import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [result, setResult] = useState("");

  const convertCurrency = async () => {
    if (!amount) {
      alert("Please enter amount in INR");
      return;
    }

    try {
      const response = await axios.get(
        "https://api.exchangerate-api.com/v4/latest/INR"
      );

      const rates = response.data.rates;
      const converted = amount * rates[currency];

      setResult(
        `${amount} INR = ${converted.toFixed(2)} ${currency}`
      );
    } catch (error) {
      console.log(error);
      alert("Error fetching exchange rate");
    }
  };

  return (
    <div classname="container" style={{ textAlign: "center", marginTop: "50px" }}>
      <h2> Currency Converter (INR → Selected Currency)</h2>

      <textarea
        placeholder="Enter amount in INR"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        rows="3"
        cols="30"
      />

      <br /><br />

      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="GBP">GBP</option>
        <option value="SGD">SGD</option>
        <option value="EUR">EUR</option>
      </select>

      <br /><br />

      <button onClick={convertCurrency}>Convert</button>

      <h3 classname="result">{result}</h3>
    </div>
  );
}

export default App;