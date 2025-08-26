import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Logger from "../utils/Logger";

const RedirectHandler = () => {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("shortLinks")) || [];
    const link = stored.find((l) => l.code === code);

    if (!link) {
      Logger.error(`No mapping found for code: ${code}`);
      alert("Invalid or expired short URL!");
      navigate("/");
      return;
    }

    const now = new Date().getTime();
    if (now > link.expiry) {
      Logger.warn(`Link expired: ${code}`);
      alert("This short link has expired!");
      navigate("/");
      return;
    }

    Logger.info(`Redirecting to: ${link.originalUrl}`);
    window.location.href = link.originalUrl;
  }, [code, navigate]);

  return <p className="p-4">Redirecting...</p>;
};

export default RedirectHandler;
