import "./App.css";
import { useContext } from "react";
import MessageContext from "./context/MessageContext";

export default function App() {
  const message = "Hello from Context API";
  return (
    <MessageContext.Provider value={message}>
      <ComponentA />
    </MessageContext.Provider>
  );
}

function ComponentA() {
  return <ComponentB />;
}

function ComponentB() {
  const message = useContext(MessageContext);
  return <div>message: {message}</div>;
}
