import { useState, useEffect } from "react";

export default function Fetch() {

  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "GET"
      })

      const jsonData = await response.json()
      setData(jsonData)
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <h1>data fetching using fetch</h1>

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