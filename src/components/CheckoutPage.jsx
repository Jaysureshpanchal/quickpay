
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Wallet,
  Check,
  ShieldCheck,
  Volume2,
  VolumeX,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient";
import PaymentReceipt from "./PaymentReceipt";

// Original QuickPay confirmation chime.
// Uses Web Audio API; no sound file is required.
function playSuccessSound(audioContext) {
  if (!audioContext || audioContext.state !== "running") {
    return;
  }

  const notes = [
    { frequency: 523.25, start: 0, duration: 0.18 },
    { frequency: 659.25, start: 0.13, duration: 0.18 },
    { frequency: 783.99, start: 0.27, duration: 0.32 },
  ];

  const now = audioContext.currentTime;

  notes.forEach(({ frequency, start, duration }) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(
      0.0001,
      now + start
    );

    gain.gain.exponentialRampToValueAtTime(
      0.09,
      now + start + 0.025
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + start + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now + start);
    oscillator.stop(now + start + duration + 0.02);
  });
}

const confettiPieces = Array.from(
  { length: 18 },
  (_, index) => ({
    id: index,
    angle: (index / 18) * Math.PI * 2,
    distance: 75 + (index % 4) * 20,
    color: [
      "#10b981",
      "#34d399",
      "#fbbf24",
      "#60a5fa",
      "#a78bfa",
    ][index % 5],
  })
);

export default function CheckoutPage() {
  const { id } = useParams();

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [celebrating, setCelebrating] = useState(false);

  const audioContextRef = useRef(null);
  const celebrationTimerRef = useRef(null);

  // Fetch the payment request
  useEffect(() => {
    let active = true;

    async function loadPayment() {
      setLoading(true);
      setError("");
      setPayment(null);
      setCelebrating(false);

      try {
        const { data, error } =
          await supabase.functions.invoke(
            "demo-checkout",
            {
              body: {
                id,
                action: "get",
              },
            }
          );

        if (error) throw error;
        if (data?.error) throw new Error(data.error);

        if (active) {
          setPayment(data.payment);
        }
      } catch {
        if (active) {
          setError("Unable to load payment request.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPayment();

    return () => {
      active = false;
    };
  }, [id]);

  // Clean up celebration timer
  useEffect(() => {
    return () => {
      if (celebrationTimerRef.current) {
        clearTimeout(celebrationTimerRef.current);
      }

      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
        audioContextRef.current = null;
      }
    };
  }, []);

  async function completePayment() {
    if (!payment || payment.status !== "pending" || processing) {
      return;
    }

    // Initialize audio during the user's click.
    // This helps satisfy browser audio restrictions.
    if (soundEnabled) {
      try {
        const AudioContextClass =
          window.AudioContext || window.webkitAudioContext;

        if (AudioContextClass) {
          if (!audioContextRef.current) {
            audioContextRef.current = new AudioContextClass();
          }

          await audioContextRef.current.resume();
        }
      } catch {
        // Audio is optional. Payment simulation continues.
      }
    }

    setProcessing(true);
    setError("");

    try {
      const { data, error } =
        await supabase.functions.invoke(
          "demo-checkout",
          {
            body: {
              id,
              action: "complete",
            },
          }
        );

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      // Show success only after the server confirms it.
      setPayment((previous) => ({
        ...previous,
        status: "success",
      }));

      setCelebrating(true);

      if (soundEnabled) {
        playSuccessSound(audioContextRef.current);
      }

      if (celebrationTimerRef.current) {
        clearTimeout(celebrationTimerRef.current);
      }

      celebrationTimerRef.current = setTimeout(() => {
        setCelebrating(false);
      }, 2200);

    } catch {
      setError(
        "The demo payment could not be completed. Refresh to check its status."
      );
    } finally {
      setProcessing(false);
    }
  }

  const amount = payment
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(Number(payment.amount))
    : "";

  const success = payment?.status === "success";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50 to-slate-100 flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-200/70 overflow-hidden border border-white">

        {/* QUICKPAY HEADER */}
        <div className="relative bg-slate-950 px-7 py-8 text-white overflow-hidden">

          <div className="absolute -right-12 -top-12 h-40 w-40 bg-emerald-500/20 rounded-full blur-3xl" />

          <div className="relative flex justify-between items-center">

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500 p-2 rounded-xl">
                <Wallet size={26} />
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  QuickPay
                </h1>

                <p className="text-xs text-slate-400">
                  Secure-looking demo checkout
                </p>
              </div>
            </div>

            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              aria-label={
                soundEnabled ? "Mute sound" : "Enable sound"
              }
              aria-pressed={soundEnabled}
              className="rounded-xl p-3 bg-white/10 hover:bg-white/20 transition"
            >
              {soundEnabled
                ? <Volume2 size={20} />
                : <VolumeX size={20} />}
            </button>
          </div>
        </div>

        {/* MAIN CHECKOUT */}
        <div className="p-7 sm:p-8">

          {loading ? (
            <div className="flex flex-col items-center justify-center py-14">
              <LoaderCircle
                size={52}
                className="text-emerald-600 animate-spin motion-reduce:animate-none"
              />

              <h2 className="mt-6 font-semibold text-slate-800">
                Loading payment...
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Please wait a moment
              </p>
            </div>

          ) : !payment ? (
            <div className="py-12 text-center">
              <h2 className="text-xl font-bold text-red-600">
                Payment Not Found
              </h2>

              <p className="text-slate-500 text-sm mt-3">
                {error || "Invalid payment reference."}
              </p>
            </div>

          ) : (
            <>
              {/* AMOUNT */}
              {!success && !processing && (
                <div className="text-center">

                  <p className="text-sm text-slate-500">
                    Amount Requested
                  </p>

                  <h2 className="text-4xl font-bold text-slate-900 mt-3">
                    {amount}
                  </h2>

                  <span className="inline-block mt-4 rounded-full bg-amber-50 text-amber-700 px-4 py-2 text-xs font-semibold">
                    Demo Payment Pending
                  </span>
                </div>
              )}

              {/* PROCESSING ANIMATION */}
              {processing && (
                <div
                  role="status"
                  aria-live="polite"
                  className="text-center py-12"
                >
                  <div className="relative mx-auto w-28 h-28 flex items-center justify-center">

                    <div className="absolute inset-0 rounded-full border-4 border-emerald-100" />

                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-emerald-500 border-r-emerald-500 animate-spin motion-reduce:animate-none" />

                    <Wallet
                      size={42}
                      className="text-emerald-600"
                    />
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 mt-8">
                    Processing Demo Payment
                  </h2>

                  <p className="text-sm text-slate-500 mt-3">
                    Waiting for server confirmation...
                  </p>

                  <div className="flex justify-center gap-2 mt-7">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-2.5 h-2.5 bg-emerald-500 rounded-full qp-loading-dot"
                        style={{
                          animationDelay: `${i * 150}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* SUCCESS ANIMATION */}
              {success && !processing && (
                <div
                  role="status"
                  aria-live="polite"
                  className="text-center relative py-4"
                >
                  <div className="relative mx-auto w-36 h-36 flex items-center justify-center">

                    {/* Success glow */}
                    <div className="absolute inset-2 rounded-full bg-emerald-100 qp-success-glow" />

                    {/* Animated checkmark */}
                    <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-300/50 qp-success-pop">

                      <Check
                        size={66}
                        strokeWidth={3.5}
                        className="text-white qp-checkmark"
                      />
                    </div>

                    {/* Confetti */}
                    {celebrating && confettiPieces.map((piece) => (
                      <span
                        key={piece.id}
                        className="qp-confetti"
                        style={{
                          backgroundColor: piece.color,
                          "--dx": `${Math.cos(piece.angle) * piece.distance}px`,
                          "--dy": `${Math.sin(piece.angle) * piece.distance}px`,
                          "--delay": `${piece.id * 20}ms`,
                        }}
                      />
                    ))}
                  </div>

                  <h2 className="text-2xl font-bold text-emerald-600 mt-6 qp-fade-up">
                    Demo Payment Successful!
                  </h2>

                  <p className="text-4xl font-bold text-slate-900 mt-4 qp-fade-up">
                    {amount}
                  </p>

                  <p className="text-sm text-slate-500 mt-4">
                    Your simulated payment is complete.
                  </p>

                  <span className="inline-block mt-5 bg-emerald-50 text-emerald-700 rounded-full px-4 py-2 text-xs font-semibold">
                    Simulation Confirmed
                  </span>
                </div>
              )}

              {/* PAYMENT DETAILS */}
              {!processing && (
                <div className="mt-8 bg-slate-50 rounded-2xl p-5 space-y-4">

                  <div>
                    <p className="text-xs text-slate-500">
                      Payment Reference
                    </p>

                    <p className="text-xs font-medium break-all mt-1">
                      {payment.id}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs text-slate-500">
                      Payment Description
                    </p>

                    <p className="font-medium text-slate-800 mt-1 break-words">
                      {payment.description || "Payment request"}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4 flex justify-between">
                    <span className="text-sm text-slate-500">
                      Status
                    </span>

                    <span className={
                      success
                        ? "text-sm font-semibold text-emerald-600"
                        : "text-sm font-semibold text-amber-600"
                    }>
                      {success
                        ? "Demo Success"
                        : payment.status}
                    </span>
                  </div>
                </div>
              )}

              {/* PAYMENT BUTTON */}
              {payment.status === "pending" && !processing && (
                <button
                  onClick={completePayment}
                  className="w-full mt-7 flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-emerald-200 transition-all hover:-translate-y-0.5 motion-reduce:transform-none"
                >
                  Complete Demo Payment
                  <ArrowRight size={21} />
                </button>
              )}

              {/* FAILED OR OTHER FINAL STATUS */}
              {!success &&
                !processing &&
                payment.status !== "pending" && (
                  <p className="text-center text-red-600 text-sm mt-6">
                    This payment request can no longer be completed.
                  </p>
                )}

              {/* ERROR */}
              {error && (
                <p
                  role="alert"
                  className="mt-5 bg-red-50 text-red-600 text-sm rounded-xl p-4"
                >
                  {error}
                </p>
              )}

              {/* RECEIPT */}
              {success && !processing && (
                <PaymentReceipt payment={payment} />
              )}

              <div className="mt-7 flex items-center justify-center gap-2 text-slate-400 text-xs">
                <ShieldCheck size={16} />
                Demo Only — No Real Money Transferred
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
