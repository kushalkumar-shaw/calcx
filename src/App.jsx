import { useState, useEffect } from 'react';

function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isNewNumber, setIsNewNumber] = useState(true);
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);

  const handleNumClick = (num) => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperatorClick = (op) => {
    const currentVal = parseFloat(display);
    
    if (operator && !isNewNumber) {
      const result = calculate(previousValue, currentVal, operator);
      setDisplay(String(result));
      setPreviousValue(result);
      setEquation(result + ' ' + op);
    } else {
      setPreviousValue(currentVal);
      setEquation(display + ' ' + op);
    }
    
    setOperator(op);
    setIsNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const handleEqualClick = () => {
    if (!operator) return;
    
    const currentVal = parseFloat(display);
    const result = calculate(previousValue, currentVal, operator);
    
    setDisplay(String(result));
    setEquation('');
    setOperator(null);
    setPreviousValue(null);
    setIsNewNumber(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setOperator(null);
    setPreviousValue(null);
    setIsNewNumber(true);
  };

  const handleBackspace = () => {
    if (isNewNumber) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
    if (display.length === 1 || (display.length === 2 && display.startsWith('-'))) {
       setDisplay('0');
       setIsNewNumber(true);
    }
  };

  const handleDecimal = () => {
    if (isNewNumber) {
      setDisplay('0.');
      setIsNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleNumClick(e.key);
      if (e.key === '.') handleDecimal();
      if (e.key === 'Backspace') handleBackspace();
      if (e.key === 'Escape') handleClear();
      if (e.key === 'Enter' || e.key === '=') handleEqualClick();
      if (e.key === '+') handleOperatorClick('+');
      if (e.key === '-') handleOperatorClick('-');
      if (e.key === '*') handleOperatorClick('×');
      if (e.key === '/') handleOperatorClick('÷');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [display, isNewNumber, operator, previousValue]);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background ambient decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/20 blur-[100px] animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-600/20 blur-[100px] animate-pulse" style={{ animationDuration: '5s' }} />
      
      {/* Calculator Container */}
      <div className="w-full max-w-sm rounded-[2rem] bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 shadow-[0_0_40px_rgba(0,0,0,0.5)] p-6 flex flex-col gap-6 relative z-10">
        
        {/* Display Area */}
        <div className="flex flex-col items-end justify-end h-32 bg-slate-800/60 rounded-2xl p-5 border border-slate-700/30 shadow-inner">
          <div className="text-slate-400 text-sm h-6 font-medium tracking-wider mb-1">
            {equation}
          </div>
          <div className="text-white text-5xl font-light tracking-tight truncate w-full text-right transition-all duration-150">
            {display}
          </div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3">
          <Button onClick={handleClear} className="col-span-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20">AC</Button>
          <Button onClick={handleBackspace} className="bg-slate-700/40 text-slate-300 hover:bg-slate-700/60 border border-slate-600/30">⌫</Button>
          <Button onClick={() => handleOperatorClick('÷')} active={operator === '÷'} className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 text-2xl font-light">÷</Button>
          
          <Button onClick={() => handleNumClick('7')}>7</Button>
          <Button onClick={() => handleNumClick('8')}>8</Button>
          <Button onClick={() => handleNumClick('9')}>9</Button>
          <Button onClick={() => handleOperatorClick('×')} active={operator === '×'} className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 text-2xl font-light">×</Button>
          
          <Button onClick={() => handleNumClick('4')}>4</Button>
          <Button onClick={() => handleNumClick('5')}>5</Button>
          <Button onClick={() => handleNumClick('6')}>6</Button>
          <Button onClick={() => handleOperatorClick('-')} active={operator === '-'} className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 text-2xl font-light">−</Button>
          
          <Button onClick={() => handleNumClick('1')}>1</Button>
          <Button onClick={() => handleNumClick('2')}>2</Button>
          <Button onClick={() => handleNumClick('3')}>3</Button>
          <Button onClick={() => handleOperatorClick('+')} active={operator === '+'} className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 text-2xl font-light">+</Button>
          
          <Button onClick={handleToggleSign} className="text-slate-400 bg-slate-800/40 border border-slate-700/30 hover:bg-slate-700/60">+/-</Button>
          <Button onClick={() => handleNumClick('0')}>0</Button>
          <Button onClick={handleDecimal} className="text-slate-400 bg-slate-800/40 border border-slate-700/30 hover:bg-slate-700/60">.</Button>
          <Button onClick={handleEqualClick} className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)] text-2xl border border-indigo-500/50">=</Button>
        </div>
      </div>
    </div>
  );
}

function Button({ children, onClick, className = '', active = false }) {
  const baseClasses = "flex items-center justify-center h-16 rounded-xl text-xl font-medium transition-all duration-200 active:scale-95 select-none";
  const defaultClasses = "bg-slate-800/60 text-slate-100 hover:bg-slate-700/80 border border-slate-700/50 shadow-sm backdrop-blur-sm";
  const activeClasses = active ? "ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900 bg-indigo-500/20" : "";
  
  return (
    <button 
      onClick={onClick} 
      className={`${baseClasses} ${className || defaultClasses} ${activeClasses}`}
    >
      {children}
    </button>
  );
}

export default App;
