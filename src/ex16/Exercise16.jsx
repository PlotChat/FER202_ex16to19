import React, { useState } from 'react';

const EventHandlingDemo = () => {
  const [count, setCount] = useState(0);

  const handleButtonClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Event Handling Demo</h2>
      <p>Count: {count}</p>
      <button onClick={handleButtonClick}>Increase Count</button>
    </div>
  );
};

const Exercise16 = () => {
  return (
    <div>
      <h1>Exercise 16: Demo about Event Handling</h1>
      <EventHandlingDemo />
    </div>
  );
};

export default Exercise16;
