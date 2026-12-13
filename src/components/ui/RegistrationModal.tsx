"use client";

import { AlertCircle, CheckCircle2, FileText, X } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { INTAKE_QUESTION_TEMPLATES, TWELVE_DESIRES } from "@/data/landing-content";
import { submitScanRegistration } from "@/lib/api";
import { validateStepOne, validateStepThree, validateStepTwo } from "@/lib/validation";
import type { ScanSubmissionResult } from "@/types/sai";

interface RegistrationModalProps {
  isOpen: boolean;
  preselectedDesire: string;
  onClose: () => void;
}

export default function RegistrationModal({
  isOpen,
  preselectedDesire,
  onClose
}: RegistrationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [desireName, setDesireName] = useState(preselectedDesire);
  const [wishStatement, setWishStatement] = useState("");
  const [ownName, setOwnName] = useState("");
  const [email, setEmail] = useState("");
  const [motherName, setMotherName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [ancestralName, setAncestralName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [photoFileName, setPhotoFileName] = useState<string | null>(null);
  const [intakeAnswers, setIntakeAnswers] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<ScanSubmissionResult | null>(null);

  useEffect(() => {
    if (preselectedDesire) {
      setDesireName(preselectedDesire);
    }
  }, [preselectedDesire]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const selectedDesireObj = useMemo(
    () => TWELVE_DESIRES.find((d) => d.desire === desireName),
    [desireName]
  );

  if (!isOpen) return null;

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1) {
      const err = validateStepOne(desireName, wishStatement);
      if (err) {
        setErrorMsg(err);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const err = validateStepTwo({
        ownName,
        email,
        motherName,
        fatherName,
        ancestralName,
        birthDate,
        birthPlace
      });
      if (err) {
        setErrorMsg(err);
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const err = validateStepThree(intakeAnswers, INTAKE_QUESTION_TEMPLATES.length);
    if (err) {
      setErrorMsg(err);
      return;
    }

    if (!selectedDesireObj) {
      setErrorMsg("Please select one valid desire from the twelve life domains.");
      return;
    }

    setIsSubmitting(true);
    const result = await submitScanRegistration({
      desireId: selectedDesireObj.id,
      desireName: selectedDesireObj.desire,
      programName: selectedDesireObj.programName,
      wishStatement: wishStatement.trim(),
      ownName: ownName.trim(),
      email: email.trim(),
      motherName: motherName.trim(),
      fatherName: fatherName.trim(),
      ancestralName: ancestralName.trim(),
      birthDate,
      birthTime,
      birthPlace: birthPlace.trim(),
      photoFileName,
      intakeAnswers
    });
    setIsSubmitting(false);
    setSubmissionResult(result);
    setStep(4);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sai-scan-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold-400/35 bg-[#0E1424] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/20 bg-white/5 text-alabaster transition hover:border-gold-400 hover:text-gold-300"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-400">
            SAI Scan Registration
          </span>
          <h2 id="sai-scan-modal-title" className="mt-1 font-display text-2xl text-alabaster">
            Begin Your Personalized 108-Day Protocol
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Form Progress">
            {[
              { id: 1, label: "1. Desire" },
              { id: 2, label: "2. Cosmic Inputs" },
              { id: 3, label: "3. 11 Questions" },
              { id: 4, label: "4. Status" }
            ].map((item) => (
              <div
                key={item.id}
                className={`rounded-lg border px-2 py-1.5 text-center font-mono text-xs ${
                  step >= item.id
                    ? "border-gold-400 bg-gold-400/15 text-gold-300"
                    : "border-transparent bg-white/5 text-mist"
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm text-slateSand">
                Select ONE desire from the twelve life domains. Your entire 108-day program is
                built exclusively for this desire.
              </p>

              <div>
                <label
                  htmlFor="sai-desire-select"
                  className="mb-1.5 block text-sm font-semibold text-alabaster"
                >
                  Your Chosen Desire
                </label>
                <select
                  id="sai-desire-select"
                  value={desireName}
                  onChange={(e) => setDesireName(e.target.value)}
                  className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3.5 py-2.5 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                  required
                >
                  <option value="">— Choose one desire —</option>
                  {TWELVE_DESIRES.map((item) => (
                    <option key={item.id} value={item.desire}>
                      {item.id}. {item.desire} ({item.programName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sai-wish-statement"
                  className="mb-1.5 block text-sm font-semibold text-alabaster"
                >
                  State Your Specific Wish Briefly
                </label>
                <textarea
                  id="sai-wish-statement"
                  rows={3}
                  value={wishStatement}
                  onChange={(e) => setWishStatement(e.target.value)}
                  placeholder="Describe the concrete manifestation you are committing to for 108 days..."
                  className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3.5 py-2.5 text-sm text-alabaster placeholder:text-mist focus:border-gold-400 focus:outline-none"
                  required
                />
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <p className="text-sm text-slateSand">
                Provide your five cosmic inputs for Astrology, Name Trigonometry, Aura Reading,
                Numerology, and Karma Aspects. All details are strictly confidential.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="ownName" className="mb-1 block text-xs font-semibold text-alabaster">
                    Your Full Name (Name Trigonometry)
                  </label>
                  <input
                    id="ownName"
                    type="text"
                    value={ownName}
                    onChange={(e) => setOwnName(e.target.value)}
                    placeholder="Full birth name"
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-xs font-semibold text-alabaster">
                    Email for Scan Report Delivery
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="motherName" className="mb-1 block text-xs font-semibold text-alabaster">
                    Mother&apos;s Full Name
                  </label>
                  <input
                    id="motherName"
                    type="text"
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    placeholder="Mother's name"
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="fatherName" className="mb-1 block text-xs font-semibold text-alabaster">
                    Father&apos;s Full Name
                  </label>
                  <input
                    id="fatherName"
                    type="text"
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    placeholder="Father's name"
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="ancestralName" className="mb-1 block text-xs font-semibold text-alabaster">
                    Ancestral / Family Name
                  </label>
                  <input
                    id="ancestralName"
                    type="text"
                    value={ancestralName}
                    onChange={(e) => setAncestralName(e.target.value)}
                    placeholder="Ancestral lineage name"
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="birthDate" className="mb-1 block text-xs font-semibold text-alabaster">
                    Birth Date
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="birthTime" className="mb-1 block text-xs font-semibold text-alabaster">
                    Birth Time (optional if unknown)
                  </label>
                  <input
                    id="birthTime"
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="birthPlace" className="mb-1 block text-xs font-semibold text-alabaster">
                    Birth Place (City, Country)
                  </label>
                  <input
                    id="birthPlace"
                    type="text"
                    value={birthPlace}
                    onChange={(e) => setBirthPlace(e.target.value)}
                    placeholder="e.g., Varanasi, India"
                    className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auraPhoto" className="mb-1 block text-xs font-semibold text-alabaster">
                  Recent Photograph (for Aura Reading)
                </label>
                <input
                  id="auraPhoto"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoFileName(e.target.files?.[0]?.name ?? null)}
                  className="w-full rounded-xl border border-gold-400/25 bg-obsidian-950/90 px-3 py-2 text-xs text-slateSand file:mr-3 file:rounded-full file:border-0 file:bg-gold-400/20 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-gold-300"
                />
                <p className="mt-1 text-xs text-mist">
                  {photoFileName
                    ? `Selected photograph: ${photoFileName}`
                    : "Front-facing recent photograph for chakra & aura diagnostics."}
                </p>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-3">
              <p className="text-sm text-slateSand">
                Answer the 11 intake questions calibrated to{" "}
                <strong className="text-gold-300">{desireName || "your chosen desire"}</strong>.
              </p>
              <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
                {INTAKE_QUESTION_TEMPLATES.map((buildPrompt, idx) => {
                  const key = `q${idx + 1}`;
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-gold-400/15 bg-white/[0.03] p-3"
                    >
                      <label
                        htmlFor={key}
                        className="mb-1.5 block text-xs font-semibold text-alabaster"
                      >
                        {buildPrompt(desireName || "your chosen desire")}
                      </label>
                      <input
                        id={key}
                        type="text"
                        value={intakeAnswers[key] ?? ""}
                        onChange={(e) =>
                          setIntakeAnswers((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        placeholder="Your response..."
                        className="w-full rounded-lg border border-gold-400/20 bg-obsidian-950/90 px-3 py-2 text-sm text-alabaster focus:border-gold-400 focus:outline-none"
                        required
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {step === 4 && submissionResult ? (
            <div className="rounded-2xl border border-gold-400/25 bg-obsidian-900/80 p-5 text-left">
              <div className="mb-3 flex items-center gap-2.5">
                {submissionResult.status === "submitted" ? (
                  <CheckCircle2 className="h-5 w-5 text-jade-300" />
                ) : (
                  <FileText className="h-5 w-5 text-gold-300" />
                )}
                <h3 className="font-display text-lg text-alabaster">
                  {submissionResult.status === "submitted"
                    ? "SAI Scan Registration Received"
                    : submissionResult.status === "unconfigured"
                      ? "Intake Validated — Backend Integration Pending"
                      : "Submission Error"}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slateSand">{submissionResult.message}</p>
              {selectedDesireObj ? (
                <div className="mt-4 space-y-1 border-t border-gold-400/15 pt-3 text-xs text-mist">
                  <p>
                    <strong className="text-alabaster">Selected Desire:</strong>{" "}
                    {selectedDesireObj.desire} ({selectedDesireObj.programName})
                  </p>
                  <p>
                    <strong className="text-alabaster">Applicant:</strong> {ownName} ({email})
                  </p>
                  <p>
                    <strong className="text-alabaster">Scan Delivery Window (when connected):</strong>{" "}
                    48–72 hours
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}

          {errorMsg ? (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-ember-500/40 bg-ember-500/10 px-3.5 py-2.5 text-sm text-ember-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            {step > 1 && step < 4 ? (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep((prev) => (prev === 3 ? 2 : 1));
                }}
                className="rounded-full border border-gold-400/30 px-5 py-2.5 text-sm font-semibold text-alabaster transition hover:border-gold-400"
              >
                ← Back
              </button>
            ) : null}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-2.5 text-sm font-semibold text-obsidian-950 transition hover:brightness-105"
              >
                Continue →
              </button>
            ) : null}

            {step === 3 ? (
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-2.5 text-sm font-semibold text-obsidian-950 transition hover:brightness-105 disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Validate & Submit SAI Scan"}
              </button>
            ) : null}

            {step === 4 ? (
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-2.5 text-sm font-semibold text-obsidian-950 transition hover:brightness-105"
              >
                Return to Landing Page
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}
