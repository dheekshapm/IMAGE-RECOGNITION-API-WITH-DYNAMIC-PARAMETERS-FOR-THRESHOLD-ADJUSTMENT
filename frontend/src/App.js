import React, { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/predict";


function App() {
  const [image, setImage] = useState(null);
  const [threshold, setThreshold] = useState(0.7);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
    setResults([]);
  };

  const handleThresholdChange = (e) => {
    setThreshold(Number(e.target.value));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return;

    setLoading(true);
    setResults([]);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const res = await fetch(`${API_URL}?threshold=${threshold}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      setResults([{ description: "Error", score: 0 }]);
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Image Recognition Laboratory</h1>
        <p>Upload an image for AI-powered object detection</p>
      </header>
      
      <div className="main-content">
        <div className="control-panel">
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="file-input-container">
              <label htmlFor="file-upload" className="file-input-label">
                <span className="upload-icon">📁</span>
                <span>{image ? image.name : "Select Image"}</span>
              </label>
              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input"
              />
            </div>
            
            <div className="threshold-control">
              <label className="threshold-label">
                Confidence Threshold: <span className="threshold-value">{threshold.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={threshold}
                onChange={handleThresholdChange}
                className="threshold-slider"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading || !image}
              className={`analyze-button ${loading ? 'loading' : ''}`}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Analyzing...
                </>
              ) : (
                "Analyze Image"
              )}
            </button>
          </form>
        </div>
        
        <div className="results-section">
          {image && (
            <div className="image-preview">
              <div className="preview-header">
                <h3>Image Preview</h3>
              </div>
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="preview-image"
              />
            </div>
          )}
          
          {results.length > 0 && (
            <div className="results-container">
              <div className="results-header">
                <h3>Analysis Results</h3>
                <div className="confidence-badge">
                  Threshold: {threshold.toFixed(2)}
                </div>
              </div>
              
              <div className="results-grid">
                {results.map((r, i) => (
                  <div key={i} className="result-item">
                    <div className="result-header">
                      <span className="result-label">{r.description}</span>
                      <span className="result-percentage">{(r.score * 100).toFixed(1)}%</span>
                    </div>
                    <div className="confidence-bar">
                      <div 
                        className="confidence-fill" 
                        style={{width: `${r.score * 100}%`}}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;