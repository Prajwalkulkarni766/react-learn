import axios from "axios";
import { useState, useEffect } from "react";

export default function Axios() {

  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts")
      setData(response.data)
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <h1>data fetching using axios</h1>

      <h2>Posts</h2>

      {data && data.map((post) => (
        <div>
          <label>Title: {post.title}</label>
          <br />
          <label>UserId: {post.userId}</label>
          <br />
          <label>PostId: {post.id}</label>
          <br />
          <br />
          <br />
        </div>
      ))}
    </>
  )
}