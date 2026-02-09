import { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const askJiji = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);

    const res = await fetch("http://localhost:8000/ask-jiji", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    });

    const data = await res.json();
    setResponse(data);
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      askJiji();
    }
  };

  return (
    <div className="page">
      <div className="card">
        <img
          src="photo.png"
          className="hero"
        />

        <h1>Jiji</h1>
        <p className="subtitle">Your AI Friend</p>

        <div className="search-box">
          <input
            placeholder="Explain RAG"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={askJiji} className="send-btn">
            ✈️
          </button>
        </div>

        {loading ? (
          <p className="loading">Thinking...</p>
        ) : response ? (
          <>
            <div className="response-section">
              <h2>Jiji says</h2>
              <div className="answer-card">
                <p>{response.answer}</p>
              </div>

              <div className="resources">
                {response.resources.ppt && response.resources.ppt.map((ppt, i) => (
                  <a key={i} href={ppt.url} target="_blank" rel="noopener noreferrer" className="resource-card">
                    <div className="resource-icon">📊</div>
                    <div className="resource-content">
                      <div className="resource-title">{ppt.title}</div>
                      <div className="resource-type">PowerPoint Presentation</div>
                    </div>
                    <button className="resource-btn">Open</button>
                  </a>
                ))}

                {response.resources.video && response.resources.video.map((vid, i) => (
                  <a key={i} href={vid.url} target="_blank" rel="noopener noreferrer" className="resource-card">
                    <div className="resource-icon">🎥</div>
                    <div className="resource-content">
                      <div className="resource-title">{vid.title}</div>
                      <div className="resource-type">YouTube Video</div>
                    </div>
                    <button className="resource-btn">Watch</button>
                  </a>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="default-response">
            <h2>Jiji says</h2>
            <p className="default-text">
              <strong>Retrieval-Augmented Generation (RAG)</strong> combines search with large language models to improve the accuracy of generated answers by providing relevant information from external data sources.
            </p>
            <ul className="bullet-points">
              <li>Retrieves data from external sources</li>
              <li>Uses a language model to generate answers using this data</li>
              <li>Enhances the accuracy of responses</li>
            </ul>
            <div className="default-resources">
              <a href="#" className="resource-card">
                <div className="resource-icon">📊</div>
                <div className="resource-content">
                  <div className="resource-title">Presentation on RAG</div>
                  <div className="resource-type">PowerPoint Presentation</div>
                </div>
                <button className="resource-btn">Open</button>
              </a>
              <a href="#" className="resource-card">
                <div className="resource-icon">🎥</div>
                <div className="resource-content">
                  <div className="resource-title">What is RAG? Retrieval-Augmented...</div>
                  <div className="resource-type">YouTube Video</div>
                </div>
                <button className="resource-btn">Watch</button>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
