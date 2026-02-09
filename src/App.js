import "./App.css";
import MortgageForm from "./components/MortgageForm";

function App() {
  return (
    <div className="app">
      <h1>Mortgage Calculator</h1>
      <p>Estimate your monthly repayments</p>
      <MortgageForm />
    </div>
  );
}

export default App;

