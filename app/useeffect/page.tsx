// 
"use client";

import { useEffect, useState } from "react";

export default function StaleClosureExample() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Count:", count);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [count]);

  return (
    <main>
      <p>Count: {count}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase
      </button>
    </main>
  );
}