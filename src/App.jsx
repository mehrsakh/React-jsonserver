import { useState ,useEffect} from "react";
import axios from "axios" ; 

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(()=>
  {
    axios.get("http://localhost:3000/posts").then((res) => console.log(res));
  } , [])
  const handleSubmit = (e) => {
    e.preventDefault()
    axios.get("http://localhost:3000/posts"),{title:user , views:};
  } , [])
  };

  return (
    <div style={{ padding: "20px", border: "2px solid black" , marginLeft:"250px" }}>
      <h2 style={{marginLeft:"10px"}}>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button style={{marginLeft:"45px"}} type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;