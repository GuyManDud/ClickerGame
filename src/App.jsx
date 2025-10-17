import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const clickAdd = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Score: {count}</p>
      <button onClick={clickAdd}>Hello</button>
    </div>
  );
}

export default App;
