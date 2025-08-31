import axios from "axios";
import { useEffect, useState } from "react";

export const usePostScreenHook = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts"
      );
      // console.log("response.data", response.data?.slice(0, 1));
      setPosts(response.data);
    } catch (error) {
      console.log(error);
      setError(
        "Oops! Something went wrong while fetching posts. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
    fetchPosts,
  };
};
