import { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <p className="count-display">{count}</p>

      <div className="button-group">
        <button onClick={handleDecrement} className="btn btn-decrement">
          Decrement
        </button>
        <button onClick={handleReset} className="btn btn-reset">
          Reset
        </button>
        <button onClick={handleIncrement} className="btn btn-increment">
          Increment
        </button>
      </div>

      {count === 0 && (
        <p className="limit-message">Minimum limit reached</p>
      )}
    </div>
  );
}

export default Counter;