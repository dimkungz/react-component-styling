import "./App.css";
import Alert from "./components/Alert";
import Button from "./components/Button";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button className="Primary">Large</Button>
        <Button className="Secondary">Large</Button>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert className="Error" />
        <Alert className="Warning" />
        <Alert className="Info" />
        <Alert className="Success" />
      </div>
    </div>
  );
}

export default App;
