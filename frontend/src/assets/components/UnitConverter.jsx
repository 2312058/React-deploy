import React, { useState } from 'react';
import './UnitConverter.css';

const units = {
  meter: 1,
  kilometer: 0.001,
  mile: 0.000621371,
  foot: 3.28084,
};

function UnitConverter() {
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState('meter');
  const [toUnit, setToUnit] = useState('kilometer');
  const [result, setResult] = useState(null);

  const convert = () => {
    const valueInMeters = parseFloat(inputValue) * units[fromUnit];
    const convertedValue = valueInMeters / units[toUnit];
    setResult(convertedValue.toFixed(4));
  };

  return (
    <div className="converter-container">
      <h2>Unit Converter</h2>
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter value"
      />
      <div className="selectors">
        <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
          {Object.keys(units).map((unit) => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
        <span>to</span>
        <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
          {Object.keys(units).map((unit) => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
      </div>
      <button onClick={convert}>Convert</button>
      {result && <p className="result">{inputValue} {fromUnit} = {result} {toUnit}</p>}
    </div>
  );
}

export default UnitConverter;