import {useState} from "react";
import ResultCard from "./ResultCard";

function MortgageForm() {
    const [values, setValues] = useState({
        price:"",
        deposit:"",
        rate:"",
        term:""
    });
    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        setValues({...values, [e.target.name]: e.target.value });
    };

    const calculateMortgage = () => {
        const loan = values.price - values.deposit;
        const monthlyRate = values.rate / 100/ 12;
        const months = values.term * 12;

        const monthly =
            (loan * monthlyRate) /
            (1 - Math.pow(1 + monthlyRate, -months));

        setResult(monthly.toFixed(2));
    };

    return (
        <div className="card">
            <labell>Property Price (£)</labell>
            <input name="price" onChange={handleChange} />

            <label>Deposit (£)</label>
            <input name="deposit" onChange={handleChange} />

            <label>Interest Rate (%)</label>
            <input name="rate" onChange={handleChange} />

            <label>Mortgage Term (Years)</label>
            <input name="term" onChange={handleChange} />

            <button onClick={calculateMortgage}>Calculate</button>

            {result && <ResultCard result={result} />}
        </div>
    );
}

export default MortgageForm;
