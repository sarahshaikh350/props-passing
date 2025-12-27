import Child from "./Child";

function Middle({ message, setMessage }) {
  return (
    <div>
      <h3 className="h3">Middle Component</h3>
      <Child message={message} setMessage={setMessage} />
    </div>
  );
}

export default Middle;
