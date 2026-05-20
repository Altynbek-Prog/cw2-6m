import { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        if (!res.ok) throw new Error("ошибка");
        return res.json();
      })
      .then((data) => setPosts(data));
  }, []);

  return (
    <div className="App">
      <ul>
        <h1>Посты</h1>
        {posts.map((p) => (
          <li key={p.id}>
            <strong>{p.title}</strong> <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
