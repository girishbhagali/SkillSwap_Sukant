"use client";
import App from "./App";
import { UserContextProvider } from "./util/UserContext";

export default function Page() {
  return (
    <UserContextProvider>
      <App />
    </UserContextProvider>
  );
}
