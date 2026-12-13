export type CivilizationId = "india" | "china" | "japan";

export interface PillarData {
  id: CivilizationId;
  emoji: string;
  tag: string;
  title: string;
  subtitle: string;
  items: readonly string[];
  footerLead: string;
  footerEmphasis: string;
  imageSrc: string;
  imageAlt: string;
}

export interface WitnessRow {
  witness: string;
  civilization: string;
  pillarId: CivilizationId;
  functionText: string;
}

export interface ScanInputRow {
  input: string;
  reveals: string;
}

export interface ReportSectionItem {
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface PrescriptionLayer {
  badge: string;
  pillarId: CivilizationId;
  title: string;
  items: readonly string[];
}

export interface DesireDomain {
  id: number;
  desire: string;
  promise: string;
  programName: string;
}

export interface ProgramPhase {
  phase: string;
  days: string;
  name: string;
  description: string;
}

export interface NineDayStep {
  day: string;
  name: string;
  action: string;
}

export interface FailureMode {
  id: number;
  mode: string;
  meaning: string;
}

export interface DiagnosticCheckpoint {
  checkpoint: string;
  ifWorking: string;
  ifNotWorking: string;
}

export interface IndicatorItem {
  label: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ScanRegistrationPayload {
  desireId: number;
  desireName: string;
  programName: string;
  wishStatement: string;
  ownName: string;
  email: string;
  motherName: string;
  fatherName: string;
  ancestralName: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  photoFileName: string | null;
  intakeAnswers: Record<string, string>;
}

export interface ScanSubmissionResult {
  status: "submitted" | "unconfigured" | "error";
  message: string;
  referenceId?: string;
}
