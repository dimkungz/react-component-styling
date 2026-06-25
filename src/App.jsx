import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button type = "Primary" message = "Primary"/>
        <Button type = "Secondary" message = "Secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
       <Alert type = "error" message = "This is error alert box" />
       <Alert type = "warning" message = "This is warning alert box" />
       <Alert type = "info" message = "This is info alert box" />
       <Alert type = "success" message = "This is success alert box" />
      </div>
    </div>
  );
}

export default App;
