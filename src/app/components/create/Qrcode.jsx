"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

const QRCodeGenerator = ({ text, size = 256 }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  useEffect(() => {
    let active = true;

    const generateQRCode = async () => {
      try {
        const url = await QRCode.toDataURL(text, {
          width: size,
          margin: 2,
          color: {
            dark: "#0f172a",
            light: "#ffffff",
          },
        });
        if (active) setQrCodeUrl(url);
      } catch (err) {
        console.error("Error generating QR code:", err);
      }
    };

    if (text) {
      generateQRCode();
    }

    return () => {
      active = false;
    };
  }, [text, size]);

  if (!text) {
    return null;
  }

  return (
    <div
      className="flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {qrCodeUrl ? (
        <img
          src={qrCodeUrl}
          alt="QR Code"
          className="rounded-lg shadow-lg"
          width={size}
          height={size}
        />
      ) : (
        <div
          className="rounded-lg bg-slate-100 animate-pulse"
          style={{ width: size, height: size }}
        />
      )}
    </div>
  );
};

export default QRCodeGenerator;
