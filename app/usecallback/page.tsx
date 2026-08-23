"use client";

import { memo, useCallback, useState } from "react";

const Child = memo(function Child({
  onClick,
}: {
  onClick: () => void;
}) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
});

export default function UseCallbackExample() {
  const [count, setCount] = useState(0);

  const handleChildClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <main>
      <h1>useCallback Example</h1>

      <p>Count: {count}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase Count
      </button>

      <Child onClick={handleChildClick} />
    </main>
  );
}