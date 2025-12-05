// testApi.mjs
import fetch from "node-fetch";

const API_BASE = "https://christmas-movie-bingo-api.onrender.com/api";

async function test() {
  try {
    const url = `${API_BASE}/bingo`;
    console.log("Fetching:", url);

    const res = await fetch(url);
    const text = await res.text();

    console.log("Status:", res.status);
    console.log("Raw Response:\n", text);

    // Only parse JSON if response *looks* like JSON
    if (text.trim().startsWith("{") || text.trim().startsWith("[")) {
      const json = JSON.parse(text);
      console.log("Parsed JSON:", json);
    } else {
      console.log("Response was not JSON (likely HTML or error page).");
    }

  } catch (err) {
    console.error("Fetch failed:", err);
  }
}

test();
