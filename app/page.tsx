"use client";

import { useContext } from "react";
import { UserContext, UserProvider } from "./usercontext";

export default function Home() {
  return (
    <UserProvider>
      <Dashboard />
    </UserProvider>
  );
}

function Dashboard() {
  return <Profile />;
}

function Profile() {
  return <UserCard />;
}

function UserCard() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("UserCard must be inside UserProvider");
  }

  const { user } = context;

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <p>Role: {user.role}</p>
    </div>
  );
}
