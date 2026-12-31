import { FORM_ENDPOINT } from '../data/luxtrilData';

/**
 * Posts form payloads to the existing Luxtril PHP endpoint (/api/submit.php)
 * without fabricating success when the endpoint is unavailable in local preview.
 */
export async function submitLuxtrilForm(formType, fields) {
  const payload = new URLSearchParams();
  payload.append('formType', formType);
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      payload.append(key, String(value).trim());
    }
  });

  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    body: payload.toString(),
  });

  if (!response.ok) {
    throw new Error(`Submission endpoint returned status ${response.status}`);
  }

  return response;
}
