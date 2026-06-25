import "./App.css";
import Alert from "./components/Alert";
import Button from "./components/Button";

function App() {
  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Render ตัว Button 2 แบบ */}
      <Button variant="primary">Large</Button>
      <Button variant="secondary">Large</Button>

      {/* Render ตัว Alert 4 แบบ */}
      <Alert variant="error">This is error alert box</Alert>
      <Alert variant="warning">This is warning alert box</Alert>
      <Alert variant="info">This is info alert box</Alert>
      <Alert variant="success">This is success alert box</Alert>
    </div>
  );
}

export default App;
