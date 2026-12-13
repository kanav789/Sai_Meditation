import type { ScanRegistrationPayload } from "@/types/sai";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStepOne(desireName: string, wishStatement: string): string | null {
  if (!desireName.trim()) {
    return "Please select ONE desire from the twelve life domains.";
  }
  if (wishStatement.trim().length < 5) {
    return "Please state your specific wish clearly (at least 5 characters).";
  }
  return null;
}

export function validateStepTwo(
  payload: Pick<
    ScanRegistrationPayload,
    "ownName" | "email" | "motherName" | "fatherName" | "ancestralName" | "birthDate" | "birthPlace"
  >
): string | null {
  if (!payload.ownName.trim()) return "Please enter your full name for Name Trigonometry.";
  if (!EMAIL_REGEX.test(payload.email.trim())) {
    return "Please enter a valid email address for Scan Report delivery.";
  }
  if (!payload.motherName.trim()) return "Please enter your mother's full name.";
  if (!payload.fatherName.trim()) return "Please enter your father's full name.";
  if (!payload.ancestralName.trim()) return "Please enter your ancestral or family name.";
  if (!payload.birthDate.trim()) return "Please provide your birth date.";
  if (!payload.birthPlace.trim()) return "Please provide your birth place (city, country).";
  return null;
}

export function validateStepThree(
  intakeAnswers: Record<string, string>,
  questionCount: number
): string | null {
  for (let i = 1; i <= questionCount; i++) {
    const key = `q${i}`;
    if (!intakeAnswers[key]?.trim()) {
      return `Please answer intake question ${i} before proceeding.`;
    }
  }
  return null;
}
