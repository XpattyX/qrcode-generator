import React from "react";

export default function Qrtype({ type, setType, dict }) {
  const types = [
    { id: "url", label: dict.type.url },
    { id: "text", label: dict.type.text },
  ];

  return (
    <div
      className="inline-flex gap-1 rounded-full bg-slate-100 p-1"
      role="tablist"
      aria-label={dict.mode.single}
    >
      {types.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={type === item.id}
          onClick={() => setType(item.id)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
            type === item.id
              ? "bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
