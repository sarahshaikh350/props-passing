function Child({ message, setMessage }) {
  return (
    <div>
      <h4>Child Component</h4>
      <p>{message}</p>
      <button className="btn"
      onClick={() => setMessage("Message changed by Child")}>
        Change Message
      </button>
    </div>
  );
}

export default Child;
