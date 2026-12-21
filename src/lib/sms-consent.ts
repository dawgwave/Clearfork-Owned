import { z } from "zod";

/** Exact SMS opt-in wording shown on every form that collects a phone number. */
export const SMS_CONSENT_TEXT =
  "By checking this box, I agree to receive SMS text messages from Clearfork Insurance Agency LLC at the phone number provided above. These messages may include quotes, policy updates, reminders, document requests, and other service-related communications. No mobile opt-in data will be shared with third parties. Message and data rates may apply. Message frequency may vary based on service activity. Reply STOP to opt out. Reply HELP or call 817-249-8683 for assistance, or email david@protectdfw.com. You can see our privacy policy at https://clearforkinsurance.com/privacy.";

export const SMS_CONSENT_REQUIRED_MESSAGE =
  "Please check the box to agree to receive text messages.";

/** Must be exactly `true`; an unchecked box is rejected. */
export const smsConsentSchema = z
  .boolean()
  .refine((v) => v === true, { message: SMS_CONSENT_REQUIRED_MESSAGE });
