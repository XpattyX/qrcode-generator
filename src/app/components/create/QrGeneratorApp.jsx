"use client";

import QRCodeGenerator from "./Qrcode";
import Qrtype from "./Qrtype";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React, { useState } from "react";
import {
  RiDownload2Line,
  RiAddLine,
  RiDeleteBin6Line,
  RiShieldCheckLine,
  RiLockLine,
  RiFlashlightLine,
  RiPriceTag3Line,
} from "react-icons/ri";
import JSZip from "jszip";
import QRCode from "qrcode";
import { t } from "@/i18n/get-dictionary";

const DEFAULT_VALUE = "www.example.com";

export default function QrGeneratorApp({ dict, locale }) {
  const [type, setType] = useState("url");
  const [bulkMode, setBulkMode] = useState(false);
  const [singleInput, setSingleInput] = useState(DEFAULT_VALUE);
  const [isDownloading, setIsDownloading] = useState(false);
  const [bulkInputs, setBulkInputs] = useState([
    { id: 1, value: DEFAULT_VALUE, filename: "qrcode_1" },
  ]);
  const [bulkTextArea, setBulkTextArea] = useState("");

  const typeLabel = dict.type[type];

  const addBulkInput = () => {
    const newId = Math.max(...bulkInputs.map((item) => item.id)) + 1;
    setBulkInputs([
      ...bulkInputs,
      { id: newId, value: "", filename: `qrcode_${newId}` },
    ]);
  };

  const removeBulkInput = (id) => {
    if (bulkInputs.length > 1) {
      setBulkInputs(bulkInputs.filter((item) => item.id !== id));
    }
  };

  const updateBulkInput = (id, field, value) => {
    setBulkInputs(
      bulkInputs.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const processBulkTextArea = () => {
    if (!bulkTextArea.trim()) return;
    const lines = bulkTextArea.split("\n").filter((line) => line.trim());
    const newInputs = lines.map((line, index) => ({
      id: Date.now() + index,
      value: line.trim(),
      filename: `qrcode_${index + 1}`,
    }));
    setBulkInputs(newInputs);
    setBulkTextArea("");
  };

  const sanitizeFilename = (filename) =>
    filename.replace(/[^a-z0-9.-]/gi, "_").substring(0, 100);

  const generateQRCanvas = async (text, size) => {
    const canvas = document.createElement("canvas");
    await QRCode.toCanvas(canvas, text, {
      width: size,
      margin: 1,
      color: { dark: "#0f172a", light: "#ffffff" },
    });
    return canvas;
  };

  const downloadSingleQR = async () => {
    try {
      setIsDownloading(true);
      const qrCanvas = await generateQRCanvas(singleInput, 512);
      qrCanvas.toBlob((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `qrcode_${sanitizeFilename(singleInput)}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        setIsDownloading(false);
      });
    } catch (error) {
      console.error("Error downloading QR code:", error);
      setIsDownloading(false);
    }
  };

  const downloadBulkQR = async () => {
    try {
      setIsDownloading(true);
      const zip = new JSZip();
      for (const item of bulkInputs) {
        if (item.value.trim()) {
          const qrCanvas = await generateQRCanvas(item.value, 512);
          const blob = await new Promise((resolve) => qrCanvas.toBlob(resolve));
          const filename = item.filename || `qrcode_${item.id}`;
          zip.file(`${sanitizeFilename(filename)}.png`, blob);
        }
      }
      const zipBlob = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(zipBlob);
      link.download = `qr-codes-${Date.now()}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Error downloading bulk QR codes:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  const filledCount = bulkInputs.filter((item) => item.value.trim()).length;

  return (
    <div className="h-full flex flex-col items-center justify-center px-3 sm:px-4 py-2 gap-2">
      {/* Hero */}
      <div className="text-center shrink-0">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight">
          {dict.hero.title}{" "}
          <span className="text-gradient-brand">{dict.hero.titleAccent}</span>
        </h1>
        <p className="text-white/60 text-xs sm:text-sm mt-0.5 short-hide-2">
          {dict.hero.subtitle}
        </p>
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 shrink-0 short-hide-2">
        <TrustBadge
          icon={<RiLockLine size={12} />}
          label={dict.trust.private}
        />
        <TrustBadge
          icon={<RiShieldCheckLine size={12} />}
          label={dict.trust.noSignup}
        />
        <TrustBadge
          icon={<RiPriceTag3Line size={12} />}
          label={dict.trust.free}
        />
        <TrustBadge
          icon={<RiFlashlightLine size={12} />}
          label={dict.trust.instant}
        />
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center shrink-0">
        <div className="glass-panel rounded-full p-1 flex">
          <ModeButton active={!bulkMode} onClick={() => setBulkMode(false)}>
            {dict.mode.single}
          </ModeButton>
          <ModeButton active={bulkMode} onClick={() => setBulkMode(true)}>
            {dict.mode.bulk}
          </ModeButton>
        </div>
      </div>

      {/* Main card */}
      <div className="glass-card w-full max-w-4xl rounded-2xl shadow-2xl flex-1 min-h-0 overflow-hidden">
        {!bulkMode ? (
          <SingleMode
            dict={dict}
            type={type}
            setType={setType}
            typeLabel={typeLabel}
            singleInput={singleInput}
            setSingleInput={setSingleInput}
            downloadSingleQR={downloadSingleQR}
            isDownloading={isDownloading}
          />
        ) : (
          <BulkMode
            dict={dict}
            type={type}
            setType={setType}
            typeLabel={typeLabel}
            bulkInputs={bulkInputs}
            addBulkInput={addBulkInput}
            removeBulkInput={removeBulkInput}
            updateBulkInput={updateBulkInput}
            bulkTextArea={bulkTextArea}
            setBulkTextArea={setBulkTextArea}
            processBulkTextArea={processBulkTextArea}
            downloadBulkQR={downloadBulkQR}
            filledCount={filledCount}
            isDownloading={isDownloading}
          />
        )}
      </div>
    </div>
  );
}

function TrustBadge({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-white/80 bg-white/10 border border-white/15 rounded-full px-2.5 py-1">
      <span className="text-emerald-300">{icon}</span>
      {label}
    </span>
  );
}

function ModeButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
        active
          ? "bg-white text-indigo-700 shadow-sm"
          : "text-white/70 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function SingleMode({
  dict,
  type,
  setType,
  typeLabel,
  singleInput,
  setSingleInput,
  downloadSingleQR,
  isDownloading,
}) {
  const handleChange = (value) => setSingleInput(value);

  return (
    <div className="h-full grid md:grid-cols-2 gap-0">
      {/* Left: form */}
      <div className="flex flex-col gap-3 justify-center p-4 sm:p-6 md:p-8 border-b md:border-b-0 md:border-r border-slate-100">
        <Qrtype type={type} setType={setType} dict={dict} />
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="single-input"
            className="text-xs font-medium text-slate-500"
          >
            {t(dict.form.inputLabel, { type: typeLabel })}
          </label>
          <Input
            id="single-input"
            type="text"
            placeholder={dict.form.placeholderHint}
            value={singleInput}
            onChange={(e) => handleChange(e.target.value)}
            className="h-11 text-base"
          />
        </div>
        <Button
          onClick={downloadSingleQR}
          disabled={!singleInput.trim() || isDownloading}
          className="cursor-pointer bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-500 hover:to-sky-400 text-white rounded-xl h-11 mt-1 shadow-md shadow-indigo-500/20"
        >
          <RiDownload2Line />
          {isDownloading ? dict.form.downloading : dict.form.download}
        </Button>
      </div>

      {/* Right: preview */}
      <div className="flex flex-col items-center justify-center gap-2 p-4 sm:p-6 md:p-8 bg-slate-50/60">
        <p className="text-[11px] uppercase tracking-wide font-medium text-slate-400">
          {dict.form.livePreview}
        </p>
        <div className="p-2 sm:p-3 bg-white rounded-xl shadow-sm border border-slate-100">
          <QRCodeGenerator text={singleInput || DEFAULT_VALUE} size={176} />
        </div>
        <p className="text-slate-500 text-xs text-center break-all max-w-[240px]">
          {singleInput || DEFAULT_VALUE}
        </p>
      </div>
    </div>
  );
}

function BulkMode({
  dict,
  type,
  setType,
  typeLabel,
  bulkInputs,
  addBulkInput,
  removeBulkInput,
  updateBulkInput,
  bulkTextArea,
  setBulkTextArea,
  processBulkTextArea,
  downloadBulkQR,
  filledCount,
  isDownloading,
}) {
  return (
    <div className="h-full grid md:grid-cols-2 gap-0">
      {/* Left: inputs */}
      <div className="h-full flex flex-col gap-2 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-slate-100 min-h-0">
        <Qrtype type={type} setType={setType} dict={dict} />

        <Textarea
          placeholder={t(dict.bulk.quickImportPlaceholder, { type: typeLabel })}
          value={bulkTextArea}
          onChange={(e) => setBulkTextArea(e.target.value)}
          rows={2}
          className="text-sm resize-none"
        />
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-slate-400">
            {dict.bulk.quickImportHint}
          </span>
          <Button
            onClick={processBulkTextArea}
            disabled={!bulkTextArea.trim()}
            size="sm"
            className="bg-slate-900 text-white rounded-lg cursor-pointer"
          >
            {dict.bulk.importButton}
          </Button>
        </div>

        <div className="flex items-center justify-between pt-1">
          <h3 className="text-xs font-semibold text-slate-600">
            {dict.bulk.entriesTitle} ({bulkInputs.length})
          </h3>
          <Button
            onClick={addBulkInput}
            size="sm"
            className="cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg h-7 px-2"
          >
            <RiAddLine size={14} />
            {dict.bulk.addEntry}
          </Button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar flex flex-col gap-1.5 pr-1">
          {bulkInputs.map((item, index) => (
            <div
              key={item.id}
              className="flex gap-1.5 items-center p-1.5 bg-slate-50 rounded-lg"
            >
              <span className="text-[11px] text-slate-400 w-4">
                {index + 1}
              </span>
              <Input
                placeholder={t(dict.form.placeholder, { type: typeLabel })}
                value={item.value}
                onChange={(e) =>
                  updateBulkInput(item.id, "value", e.target.value)
                }
                className="flex-1 h-8 text-xs"
              />
              <Input
                placeholder={dict.bulk.filenamePlaceholder}
                value={item.filename}
                onChange={(e) =>
                  updateBulkInput(item.id, "filename", e.target.value)
                }
                className="w-20 sm:w-28 h-8 text-xs"
              />
              {bulkInputs.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBulkInput(item.id)}
                  className="cursor-pointer text-red-500 hover:text-red-600 p-1"
                  aria-label="Remove entry"
                >
                  <RiDeleteBin6Line size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right: preview + download */}
      <div className="h-full flex flex-col gap-2 p-4 sm:p-5 bg-slate-50/60 min-h-0">
        <p className="text-[11px] uppercase tracking-wide font-medium text-slate-400 text-center">
          {t(dict.bulk.previewCount, { count: filledCount })}
        </p>
        <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {bulkInputs
              .filter((item) => item.value.trim())
              .map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-2 rounded-lg text-center border border-slate-100"
                >
                  <QRCodeGenerator text={item.value} size={72} />
                  <p className="text-[10px] mt-1 break-all text-slate-600">
                    {item.filename}
                  </p>
                </div>
              ))}
          </div>
        </div>
        <Button
          onClick={downloadBulkQR}
          disabled={filledCount === 0 || isDownloading}
          className="cursor-pointer bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-500 hover:to-sky-400 text-white rounded-xl h-11 shadow-md shadow-indigo-500/20"
        >
          <RiDownload2Line />
          {isDownloading ? dict.form.downloading : dict.bulk.downloadAll}
        </Button>
        <p className="text-[11px] text-slate-400 text-center">
          {t(dict.bulk.downloadHint, { count: filledCount })}
        </p>
      </div>
    </div>
  );
}
