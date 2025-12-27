import { useState } from "react";
import Middle from "./Middle";

function Parent() {
  const [message, setMessage] = useState("Hello from Parent");

  return (
    <div>
      <h2>Parent Component</h2>
      <Middle message={message} setMessage={setMessage} />
    </div>
  );
}

export default Parent;
