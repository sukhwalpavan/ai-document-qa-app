import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [file, setFile] = useState(null);
  const [uploadMsg, setUploadMsg] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [summary, setSummary] = useState("");

  const uploadFile = async () => {

    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(
      "http://localhost:8080/api/upload",
      formData
    );

    setUploadMsg(res.data);
  };

  const askQuestion = async () => {

    const res = await axios.post(
      "http://localhost:8080/api/ask",
      {
        question: question,
      }
    );

    setAnswer(res.data);
  };

  const getSummary = async () => {

    const res = await axios.get(
      "http://localhost:8080/api/summary"
    );

    setSummary(res.data);
  };

  return (

    <div className="container">

      <h1>AI Document & Multimedia Q&A App</h1>

      <div className="section">

        <h2>Upload PDF / Audio / Video</h2>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <br /><br />

        <button onClick={uploadFile}>
          Upload
        </button>

        <p>{uploadMsg}</p>

      </div>

      <div className="section">

        <h2>Ask Question</h2>

        <input
          type="text"
          placeholder="Ask question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <br /><br />

        <button onClick={askQuestion}>
          Ask AI
        </button>

        <p>{answer}</p>

      </div>

      <div className="section">

        <h2>Summary</h2>

        <button onClick={getSummary}>
          Generate Summary
        </button>

        <p>{summary}</p>

      </div>

      <div className="section">

        <h2>Timestamp Demo</h2>

        <p>Topic found at: 00:01:20</p>

        <button>
          Play from 00:01:20
        </button>

      </div>

    </div>
  );
}

export default App;