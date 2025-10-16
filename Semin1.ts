import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// ✅ Card component that accepts props.children
function Card({ children }) {
  const cardStyle = {
    border: "2px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    margin: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
  };

  return <div style={cardStyle}>{children}</div>;
}

// ✅ App component that uses Card
function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Props Children Example</h1>

      <Card>
        <h2>First Card</h2>
        <p>This is content inside the first card.</p>
      </Card>

      <Card>
        <h2>Second Card</h2>
        <button>Click Me</button>
      </Card>

      <Card>
        <h2>Third Card</h2>
        <ul>
          <li>Item One</li>
          <li>Item Two</li>
          <li>Item Three</li>
        </ul>
      </Card>
    </div>
  );
}

// ✅ Render App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
