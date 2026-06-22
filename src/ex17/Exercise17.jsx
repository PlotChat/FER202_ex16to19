import React, { useState } from 'react';

const RenderAndCommitDemo = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Render and Commit Demo</h2>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
};

const Exercise17 = () => {
  return (
    <div>
      <h1>Exercise 17: Demo about Render and Commit</h1>
      <RenderAndCommitDemo />
    </div>
  );
};

export default Exercise17;
