import React, { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import Logger from "../utils/Logger";

const UrlShortener = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [validity, setValidity] = useState(30); // default validity (minutes)
  const [shortLinks, setShortLinks] = useState([]);

  // Load saved links from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("shortLinks")) || [];
    setShortLinks(stored);
    Logger.info("Loaded short links from storage");
  }, []);

  // Save to localStorage whenever shortLinks change
  useEffect(() => {
    localStorage.setItem("shortLinks", JSON.stringify(shortLinks));
  }, [shortLinks]);

  const generateCode = useCallback(() => {
    return Math.random().toString(36).substring(2, 7);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!originalUrl) {
      Logger.error("Empty URL submission blocked");
      return;
    }

    const now = new Date().getTime();
    const expiry = now + validity * 60 * 1000;

    let code = customCode.trim() || generateCode();

    
    while (shortLinks.find((link) => link.code === code)) {
      code = generateCode();
    }

    const newLink = { id: uuidv4(), originalUrl, code, expiry };
    setShortLinks([...shortLinks, newLink]);
    Logger.info(`Short URL created: ${code}`);

    //To reset
    setOriginalUrl("");
    setCustomCode("");
    setValidity(30);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">🔗 React URL Shortener</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded p-6 w-full max-w-md space-y-3"
      >
        <input
          type="url"
          placeholder="Enter Original URL"
          className="border p-2 w-full rounded"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Custom Shortcode (optional)"
          className="border p-2 w-full rounded"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
        />
        <input
          type="number"
          min="1"
          placeholder="Validity in minutes (default 30)"
          className="border p-2 w-full rounded"
          value={validity}
          onChange={(e) => setValidity(Number(e.target.value))}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
        >
          Shorten URL
        </button>
      </form>

      
      <div className="mt-6 w-full max-w-md">
        <h2 className="text-lg font-semibold mb-2">📜 Shortened Links</h2>
        <ul className="space-y-2">
          {shortLinks.map((link) => (
            <li
              key={link.id}
              className="bg-white p-3 shadow rounded flex justify-between"
            >
              <div>
                <p className="text-sm">
                  Original:{" "}
                  <a
                    href={link.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 underline"
                  >
                    {link.originalUrl}
                  </a>
                </p>
                <p className="text-sm">
                  Short:{" "}
                  <a
                    href={`/r/${link.code}`}
                    className="text-green-600 underline"
                  >
                    {window.location.origin}/r/{link.code}
                  </a>
                </p>
                <p className="text-xs text-gray-500">
                  Expires: {new Date(link.expiry).toLocaleTimeString()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UrlShortener;
