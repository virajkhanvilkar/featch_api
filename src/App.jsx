
import { useState, useEffect } from "react";

function App() {
  const [user, setuser] = useState([]);
  const [loading, setloading] = useState(true);
  const [err, seterror] = useState("");

  async function getdata() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();
      setuser(data);
    }
    catch (err) {
      seterror(err.message);
    }
    finally {
      setloading(false);
    }
  }

  useEffect(() => {
    getdata();
  }, []);

  if (loading) {
    return <h2>Data is loading...</h2>;
  }

  if (err) {
    return <h2>Error: {err}</h2>;
  }

  return (
    <>
      {user.map((e) => (
        <div key={e.id}>
          <h2>{e.name}</h2>
          <h3>{e.email}</h3>
        </div>
      ))}
    </>
  );
}

export default App;
