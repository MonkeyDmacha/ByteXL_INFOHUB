import React, { useState } from "react";
import axios from "axios";

const CurrencyConverter = () => {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRate = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`https://bytexl-infohub-r356.onrender.com/api/currency?from=${from}&to=${to}`);


      setRate(response.data.rate);
    } catch (err) {
      setError("Unable to fetch currency data 😞");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>💱 Currency Converter</h2>

      <div style={{ marginTop: "15px" }}>
        <label>From: </label>
        <input
          type="text"
          value={from}
          onChange={(e) => setFrom(e.target.value.toUpperCase())}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <label>To: </label>
        <input
          type="text"
          value={to}
          onChange={(e) => setTo(e.target.value.toUpperCase())}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button onClick={fetchRate} style={{ padding: "5px 10px" }}>
          Convert
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {rate && !loading && !error && (
        <div style={{ marginTop: "20px" }}>
          <p>
            1 {from} = <strong>{rate}</strong> {to}
          </p>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
