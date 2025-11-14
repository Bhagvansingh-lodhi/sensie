import { useState, useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import "highlight.js/styles/github-dark.css";
import axios from "axios";
import "./App.css";

function App() {
  const [code, setCode] = useState(`function sum() {
  return 1 + 1;
}`);
  const [review, setReview] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    prism.highlightAll();
  }, []);

  async function reviewCode() {
    try {
      setIsLoading(true);
      setError("");
      setReview("");

      const response = await axios.post(
        "https://aicode-bh9z.onrender.com/ai/get-review",
        { code }
      );

      console.log("API response:", response.data);

      if (typeof response.data === "string") {
        setReview(response.data);
      } else if (response.data && response.data.review) {
        setReview(response.data.review);
      } else {
        setReview("❌ Unexpected response from server.");
      }
    } catch (err) {
      console.error(err);
      setError("❌ Failed to review code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app">
      {/* Top gradient blur backgrounds */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      {/* Header / Hero section */}
      <header className="hero">
        <div className="hero-left">
          <div className="badge">⚡ Live • AI-Powered</div>
          <h1>
            AI Code <span>Reviewer</span>
          </h1>
          <p className="hero-subtitle">
            Paste your code, hit <strong>Review</strong>, and get instant
            feedback like a <span>senior engineer</span> is sitting next to you.
          </p>

          <div className="hero-actions">
            <button
              className="primary-btn"
              onClick={reviewCode}
              disabled={isLoading}
            >
              {isLoading ? "Reviewing..." : "Review current code"}
            </button>
            <p className="hero-hint">No sign-up • No config • Just code.</p>
          </div>
        </div>

        <div className="hero-right">
          <div className="stat-card">
            <h3>Why this?</h3>
            <p>Perfect for debugging, learning, and polishing interviews code.</p>
          </div>
          <div className="stat-row">
            <div className="stat-pill">
              <span>🧠</span>
              <div>
                <p>Gemini powered</p>
                <small>Understands context, style & bugs.</small>
              </div>
            </div>
            <div className="stat-pill">
              <span>🚀</span>
              <div>
                <p>Instant feedback</p>
                <small>No waiting, no setup.</small>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main editor + review section */}
      <main>
        <div className="left">
          <div className="panel-header">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="panel-title">Editor.js</span>
          </div>

          <div className="code">
            <Editor
              value={code}
              onValueChange={(value) => setCode(value)}
              highlight={(value) =>
                prism.highlight(value, prism.languages.javascript, "javascript")
              }
              padding={12}
              style={{
                fontFamily: '"Fira Code", "Fira Mono", monospace',
                fontSize: 16,
                height: "100%",
                width: "100%",
                color: "#f8f8f2",
                backgroundColor: "#0c0c0c",
              }}
            />
          </div>

          <button
            onClick={reviewCode}
            className="review"
            disabled={isLoading}
          >
            {isLoading ? "Reviewing..." : "Review"}
          </button>
        </div>

        <div className="right">
          <div className="panel-header right-header">
            <span className="panel-title">AI Review</span>
          </div>

          {error && <div className="error">{error}</div>}

          {!error && !review && !isLoading && (
            <div className="placeholder">
              ✨ Start by editing the code on the left and click{" "}
              <strong>Review</strong>.<br />
              You’ll get:
              <ul>
                <li>❌ Bad Code section</li>
                <li>🔍 Issues breakdown</li>
                <li>✅ Recommended Fix</li>
                <li>💡 Improvement tips</li>
              </ul>
            </div>
          )}

          {!error && review && (
            <Markdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {review}
            </Markdown>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          Built with ❤️ &nbsp;for devs who want feedback <span>faster than a PR review</span>.
        </p>
      </footer>
    </div>
  );
}

export default App;
