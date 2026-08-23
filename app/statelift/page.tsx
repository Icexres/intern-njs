"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Counter count={count} setCount={setCount} />
      <Display count={count} />
    </div>
  );
}

interface CounterProps {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

function Counter({ count, setCount }: CounterProps) {
  return (
    <button onClick={() => setCount(count + 1)}>
      Increase
    </button>
  );
}

interface DisplayProps {
  count: number;
}

function Display({ count }: DisplayProps) {
  return <h2>Count: {count}</h2>;
}
// putting a common sttate in parent insted of prop drilling to child components. This is a simple example of state lifting in React.