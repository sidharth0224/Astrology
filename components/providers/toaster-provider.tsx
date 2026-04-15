"use client";

import { Toaster } from "react-hot-toast";

export default function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "rgba(15, 15, 42, 0.9)",
          color: "#e2e8f0",
          border: "1px solid rgba(139, 92, 246, 0.3)",
          backdropFilter: "blur(12px)",
        },
      }}
    />
  );
}
