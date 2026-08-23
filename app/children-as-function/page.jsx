"use client";

function Message({ children }) {
  const name = "ice";

  return (
    <div>
      {children(name)}
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <h1>Children as a Function</h1>

      <Message>
        {(name) => <p>Hello, {name}!</p>}
      </Message>
    </main>
  );
}