// src/api/mockApi.js
import axios from "axios";

/**
 * Dummy API call to fetch sample "courses".
 * Using a public JSON placeholder API, only for demo.
 */
export async function fetchCoursesFromDummyApi() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts?_limit=3"
  );

  // Map API posts to our course shape
  return response.data.map((post) => ({
    id: `api-${post.id}`,
    title: post.title,
    description: post.body,
    instructor: "API Instructor",
    category: "API Sample",
    source: "api",
  }));
}
