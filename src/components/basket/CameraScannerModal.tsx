"use client";

import React, { useEffect, useRef, useState } from "react";
import { Camera, QrCode, ScanBarcode, X } from "lucide-react";

interface BarcodeDetectorResult {
  rawValue?: string;
}

interface BarcodeDetectorInstance {
  detect: (source: HTMLVideoElement) => Promise<BarcodeDetectorResult[]>;
}

interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorInstance;
}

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
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [manualValue, setManualValue] = useState("");
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    let timerId: number | null = null;

    const stopStream = () => {
      if (timerId !== null) window.clearInterval(timerId);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setCameraReady(false);
    };

    const startCamera = async () => {
      setError(null);

      if (!navigator.mediaDevices?.getUserMedia) {
        setError("Camera access is not available in this browser. Enter the code manually below.");
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraReady(true);
        }

        const Detector = (
          window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }
        ).BarcodeDetector;

        if (!Detector) {
          setError(
            "Live camera detection requires Chrome, Edge, or Android WebView. You can type or paste the code below."
          );
          return;
        }

        const formats =
          mode === "qr"
            ? ["qr_code"]
            : ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39", "qr_code"];

        const detector = new Detector({ formats });

        timerId = window.setInterval(async () => {
          if (cancelled || !videoRef.current || videoRef.current.readyState < 2) {
            return;
          }
          try {
            const results = await detector.detect(videoRef.current);
            const code = results.find((r) => r.rawValue)?.rawValue?.trim();
            if (code) {
              stopStream();
              onDetected(code);
              onClose();
            }
          } catch {
            // Ignore transient frame decode errors
          }
        }, 350);
      } catch {
        setError("Camera permission denied or no camera found. Enter the code manually below.");
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      stopStream();
    };
  }, [open, mode, onDetected, onClose]);

  if (!open) return null;

  const heading =
    title ?? (mode === "qr" ? "Scan Basket QR Code" : "Scan Product Barcode");
  const desc =
    subtitle ??
    (mode === "qr"
      ? "Point your phone camera at the QR sticker on the smart basket."
      : "Point your camera at the packet's EAN-13 barcode to add it to your cart.");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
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

        <div className="p-5 space-y-4">
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-slate-900">
            <video
              ref={videoRef}
              playsInline
              muted
              className="h-full w-full object-cover"
            />
            {!cameraReady && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-white/80">
                <Camera className="h-6 w-6 animate-pulse" />
                <span>Starting camera...</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-6 rounded-xl border-2 border-dashed border-emerald-400/80" />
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
