import { useEffect, useState } from "react";

export default function PostItPages() {
  const [postIt, setPostIt] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPostIt = async () => {
    try {
      setLoading(true);
      const req = await fetch("http://localhost:3000/api/v1/postIt");
      if (!req.ok) throw new Error("Error loading");
      const datas = await req.json();
      setPostIt(datas);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchPostIt();
  }, []);

  return (
    <>
      <nav>
        <details>
          <summary>title</summary>
          <ul>
            <li>
              <p>Text</p>
            </li>
          </ul>
        </details>
      </nav>
    </>
  );
}
