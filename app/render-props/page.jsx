"use client";
import { useState } from "react";
function MouseTracker({ render }) {
  const [position, setPosition] = useState({x: 0,y: 0,});
  return (
    <div
      onMouseMove={(event) => {
        setPosition({x: event.clientX,y: event.clientY,});
      }}
      style={{
        height: "300px",
        border: "2px solid white",
        padding: "20px",
      }}
    >
      {render(position)}
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <h1>Render Props</h1>

      <MouseTracker
        render={({ x, y }) => (
          <p>
            The mouse is at ({x}, {y})
          </p>
        )}
      />
    </main>
  );
}