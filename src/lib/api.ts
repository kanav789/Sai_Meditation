import type { ScanRegistrationPayload, ScanSubmissionResult } from "@/types/sai";

/**
 * Submits a validated SAI Scan registration payload to a configured backend endpoint.
 * Does NOT simulate successful registration when no backend API is connected.
 */
export async function submitScanRegistration(
  payload: ScanRegistrationPayload
): Promise<ScanSubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_SCAN_API_URL?.trim();

  if (!endpoint) {
    return {
      status: "unconfigured",
      message:
        "All inputs have been validated and structured for your SAI Scan Report, but no backend registration endpoint (NEXT_PUBLIC_SCAN_API_URL) is currently connected."
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      return {
        status: "error",
        message:
          errorText ||
          `Registration server returned status ${response.status}. Please try again shortly.`
      };
    }

    const data = (await response.json().catch(() => ({}))) as {
      referenceId?: string;
      message?: string;
    };

    return {
      status: "submitted",
      referenceId: data.referenceId,
      message:
        data.message ||
        "Your cosmic inputs and 11 intake answers have been received. Your personalized SAI Scan Report is generated within 48–72 hours."
    };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error
          ? `Unable to reach registration endpoint: ${error.message}`
          : "Unable to reach registration endpoint."
    };
  }
}
