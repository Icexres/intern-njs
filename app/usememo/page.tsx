"use client";

import { useState, useMemo } from "react";

const numbers = [1, 2, 3, 4, 5];
export default function UseMemoExample() {
  const [count, setCount] = useState(0);

  const total = useMemo(() => {
  console.log("Calculating total...");

  return numbers.reduce((sum, number) => sum + number, 0);
}, [numbers]);

  return (
    <main>
      <h1>useMemo Example</h1>

      <p>Count: {count}</p>
      <p>Total: {total}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase Count
      </button>
    </main>
  );
}