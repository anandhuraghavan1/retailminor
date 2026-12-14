"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader, type IScannerControls } from "@zxing/browser";
import { Camera, QrCode, ScanBarcode, X } from "lucide-react";

interface CameraScannerModalProps {
  open: boolean;
  mode: "qr" | "barcode";
  title?: string;
  subtitle?: string;
  onDetected: (value: string) => void;
  onClose: () => void;
}

export function CameraScannerModal({
  open,
  mode,
  title,
  subtitle,
  onDetected,
  onClose,
}: CameraScannerModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const controlsRef = useRef<IScannerControls | null>(null);
  const detectedRef = useRef(false);
  const onDetectedRef = useRef(onDetected);
  const onCloseRef = useRef(onClose);

  onDetectedRef.current = onDetected;
  onCloseRef.current = onClose;

  const [error, setError] = useState<string | null>(null);
  const [manualValue, setManualValue] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("auto");

  // Enumerate webcams/cameras for the dropdown without restarting the active stream
  useEffect(() => {
    if (!open) return;
    let active = true;

    BrowserMultiFormatReader.listVideoInputDevices()
      .then((list) => {
        if (active) setDevices(list);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    detectedRef.current = false;
    setError(null);
    setCameraReady(false);

    const stopScanner = () => {
      if (controlsRef.current) {
        controlsRef.current.stop();
        controlsRef.current = null;
      }
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((t) => t.stop());
        videoRef.current.srcObject = null;
      }
      setCameraReady(false);
    };

    const handleResult = (rawText?: string) => {
      if (cancelled || detectedRef.current) return;
      const code = rawText?.trim();
      if (!code) return;
      detectedRef.current = true;
      stopScanner();
      onDetectedRef.current(code);
      onCloseRef.current();
    };

    const startWebcamReader = async () => {
      if (!navigator.mediaDevices?.getUserMedia || !videoRef.current) {
        setError(
          "Webcam/camera access is unavailable here. Enter the code manually below."
        );
        return;
      }

      const reader = new BrowserMultiFormatReader(undefined, {
        delayBetweenScanAttempts: 150,
        delayBetweenScanSuccess: 500,
      });

      try {
        let controls: IScannerControls;
        if (selectedDeviceId && selectedDeviceId !== "auto") {
          controls = await reader.decodeFromVideoDevice(
            selectedDeviceId,
            videoRef.current,
            (result) => handleResult(result?.getText())
          );
        } else {
          try {
            controls = await reader.decodeFromConstraints(
              {
                video: { facingMode: { ideal: "environment" } },
                audio: false,
              },
              videoRef.current,
              (result) => handleResult(result?.getText())
            );
          } catch {
            controls = await reader.decodeFromVideoDevice(
              undefined,
              videoRef.current,
              (result) => handleResult(result?.getText())
            );
          }
        }

        if (cancelled) {
          controls.stop();
          return;
        }

        controlsRef.current = controls;
        setCameraReady(true);
      } catch {
        if (!cancelled) {
          setError(
            "Could not access webcam/camera. Check browser camera permissions or enter the code manually below."
          );
        }
      }
    };

    startWebcamReader();

    return () => {
      cancelled = true;
      stopScanner();
    };
  }, [open, mode, selectedDeviceId]);

  if (!open) return null;

  const heading =
    title ?? (mode === "qr" ? "Scan Basket QR Code" : "Webcam Barcode Reader");
  const desc =
    subtitle ??
    (mode === "qr"
      ? "Hold the basket QR code in front of your webcam or phone camera."
      : "Hold any product packet barcode 15–25 cm in front of your webcam, aligned horizontally with the green line.");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
      <div className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest/10 text-forest">
              {mode === "qr" ? (
                <QrCode className="h-5 w-5" />
              ) : (
                <ScanBarcode className="h-5 w-5" />
              )}
            </span>
            <div>
              <h3 className="text-sm font-bold text-ink">{heading}</h3>
              <p className="text-[11px] text-muted">{desc}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scanner"
            className="rounded-lg p-1.5 text-muted hover:bg-cream hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          {devices.length > 1 && (
            <select
              value={selectedDeviceId}
              onChange={(e) => setSelectedDeviceId(e.target.value)}
              aria-label="Select camera"
              className="w-full rounded-lg border border-line bg-cream/50 px-3 py-2 text-xs text-ink outline-none focus:border-forest"
            >
              <option value="auto">Default Camera (Auto)</option>
              {devices.map((device, idx) => (
                <option key={device.deviceId} value={device.deviceId}>
                  {device.label || `Camera ${idx + 1}`}
                </option>
              ))}
            </select>
          )}

          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-slate-900">
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="h-full w-full object-cover"
            />
            {!cameraReady && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-white/80">
                <Camera className="h-6 w-6 animate-pulse" />
                <span>Starting webcam / camera...</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-6 rounded-xl border-2 border-dashed border-emerald-400/70" />
            <div className="pointer-events-none absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            {cameraReady && (
              <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/65 px-3 py-1 text-[10px] font-medium text-emerald-300">
                Align {mode === "qr" ? "QR code" : "barcode"} with the green line
              </span>
            )}
          </div>

          {error && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
              {error}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!manualValue.trim()) return;
              onDetected(manualValue.trim());
              setManualValue("");
              onClose();
            }}
            className="flex gap-2"
          >
            <input
              value={manualValue}
              onChange={(e) => setManualValue(e.target.value)}
              placeholder={
                mode === "qr"
                  ? "Or enter Basket ID (e.g. BSK-104)"
                  : "Or enter Barcode (e.g. 8901234567890)"
              }
              className="min-w-0 flex-1 rounded-lg border border-line bg-cream/50 px-3 py-2 text-xs text-ink outline-none focus:border-forest"
            />
            <button
              type="submit"
              className="rounded-lg bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-ink"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
