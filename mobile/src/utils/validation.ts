export type Rule = (value: string) => string;

export const emailRule: Rule = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email, like name@mail.com';

export const requiredPassword: Rule = (v) => (v ? '' : 'Enter your password');

export const nameRule = (max: number): Rule => (v) =>
  !v.trim() ? 'Name is required' : v.length > max ? `Maximum ${max} characters` : '';

export const numberRule = (max: number, required = false, decimals = true): Rule => (v) => {
  if (!v) return required ? 'This field is required' : '';
  const pattern = decimals ? /^\d+(\.\d+)?$/ : /^\d+$/;
  if (!pattern.test(v)) return decimals ? 'Numbers only' : 'Whole numbers only';
  return Number(v) <= max ? '' : `Please enter a value up to ${max}`;
};

// Turns a server validation reply into one message
export async function serverError(response: Response) {
  const data = await response.json().catch(() => ({}));
  return data.errors ? Object.values(data.errors).flat().join('\n') : 'Request failed. Try again.';
}