import "./Joke.css";
import { useState, useEffect } from "react";

export default function Joke() {
  let [joke, setJoke] = useState({});

  const URL = "https://official-joke-api.appspot.com/jokes/random";

  const getNewJoke = async () => {
    try {
      let response = await fetch(URL);
      if (!response.ok) throw new Error("Network response was not ok");
      let jsonResponse = await response.json();
      setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
    } catch (err) {
      console.error("Fetch error:", err);
      setJoke({ setup: "Oops!", punchline: "Couldn't fetch a joke 😢" });
    }
  };

  useEffect(() => {
    async function getFirstJoke() {
      let response = await fetch(URL);
      let jsonResponse = await response.json();
      setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });
    }
    getFirstJoke();
  }, []);

  return (
    <div>
      <h1>Random Joke!</h1>
      <div className="jokebox">
        <h2>{joke.setup}</h2>
        <h2>{joke.punchline}</h2>
      </div>
      <button onClick={getNewJoke} className="btn">
        New Joke
      </button>
    </div>
  );
}
