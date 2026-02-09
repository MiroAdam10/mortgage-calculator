import {useState} from "react";
import ResultCard from "./ResultCard";

function MortgageForm() {
    const [values, setValues] = useState({
        price:"",
        deposit:"",
        rate:"",
        term:"",
        type:"repayment"
    });
    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        setValues({...values, [e.target.name]: e.target.value });
    };

    const calculateMortgage = () => {
        if (!values.price || values.price <= 0) {
            alert("Please enter a valid property price");
            return;
        }
        

        const loan = values.price - values.deposit;
        const monthlyRate = values.rate / 100/ 12;
        const months = values.term * 12;

         let monthly;

         if (values.type === "interestOnly") {
            monthly = loan * monthlyRate;
         } else {
            monthly = 
                (loan * monthlyRate) /
                (1 - Math.pow(1 + monthlyRate, -months));
         }
            
        setResult(monthly.toFixed(2));
    };

    return (
        <div className="card">
            <labell>Property Price (£)</labell>
            <input name="price" onChange={handleChange} />

            <label>Deposit (£)</label>
            <input name="deposit" onChange={handleChange} />

            <label>Interest Rate (%)</label>
            <input
                type="range"
                min="0"
                max="10"
                step="0.1"
                name="rate"
                value={values.rate}
                onChange={handleChange}
            />
            <span>{values.rate}%</span>

            <label>Mortgage Term (Years)</label>
            <input
            type="number"
            name="term"
            value={values.term}
            onChange={handleChange}
            />

            <label>Mortgage Type</label>
            <select name="type" value={values.type} onChange={handleChange}>
            <option value="repayment">Repayment</option>
            <option value="interestOnly">Interest Only</option>
            </select>

            <button onClick={calculateMortgage}>Calculate</button>

            {result && <ResultCard result={result} />}
        </div>
    );
}

export default MortgageForm;
