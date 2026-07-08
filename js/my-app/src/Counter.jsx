import React, { useState } from "react";
import './App.css'

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}> Click Me! </button>
    </div>
  );
}

export default Counter;