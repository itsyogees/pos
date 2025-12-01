"use client";
import { FaSpinner } from "react-icons/fa";
import "./Loading.scss";

export default function Loading() {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner">
        <FaSpinner className="spinner-icon" />
        <p>Loading...</p>
      </div>
    </div>
  );
}

