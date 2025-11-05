import React, { useState, useEffect } from "react";
import axios from "axios";

const QuoteGenerator = () => {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Function to fetch a random quote from backend
  const fetchQuote = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://bytexl-infohub-r356.onrender.com/api/quote");

      setQuote(response.data.Quote);
      setLoading(false);
    } catch (err) {
      setError("Unable to fetch quote 😞");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>💬 Quote Generator</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <blockquote style={{ fontStyle: "italic" }}>{quote}</blockquote>
      )}
      <button onClick={fetchQuote} style={{ marginTop: "20px" }}>
        Get New Quote
      </button>
    </div>
  );
};

export default QuoteGenerator;
