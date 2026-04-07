import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');

  function handleButtonClick(value) {
    if (display === '0') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  }

  function handleClear() {
    setDisplay('0');
  }

  function handleEquals() {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch (error) {
      setDisplay('Error');
    }
  }

  return (
    <div className="calculator">
      <h1>Calculator</h1>
      <input 
        type="text" 
        className="display" 
        value={display} 
        readOnly 
        data-testid="display"
      />
      <div className="buttons">
        <button onClick={() => handleButtonClick('7')} data-testid="btn-7">7</button>
        <button onClick={() => handleButtonClick('8')} data-testid="btn-8">8</button>
        <button onClick={() => handleButtonClick('9')} data-testid="btn-9">9</button>
        <button onClick={() => handleButtonClick('/')} data-testid="btn-divide">/</button>
        
        <button onClick={() => handleButtonClick('4')} data-testid="btn-4">4</button>
        <button onClick={() => handleButtonClick('5')} data-testid="btn-5">5</button>
        <button onClick={() => handleButtonClick('6')} data-testid="btn-6">6</button>
        <button onClick={() => handleButtonClick('*')} data-testid="btn-multiply">*</button>
        
        <button onClick={() => handleButtonClick('1')} data-testid="btn-1">1</button>
        <button onClick={() => handleButtonClick('2')} data-testid="btn-2">2</button>
        <button onClick={() => handleButtonClick('3')} data-testid="btn-3">3</button>
        <button onClick={() => handleButtonClick('-')} data-testid="btn-subtract">-</button>
        
        <button onClick={() => handleButtonClick('0')} data-testid="btn-0">0</button>
        <button onClick={() => handleButtonClick('E')} data-testid="btn-e">E</button>
        <button onClick={handleClear} data-testid="btn-clear">C</button>
        <button onClick={handleEquals} data-testid="btn-equals">=</button>
        
        <button onClick={() => handleButtonClick('+')} data-testid="btn-add">+</button>
      </div>
    </div>
  );
}
