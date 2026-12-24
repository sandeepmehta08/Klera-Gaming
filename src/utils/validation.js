const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  if (!email) return "Email is required.";
  if (!EMAIL_REGEX.test(email)) return "Enter a valid email address.";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return "";
}

export function validatePositiveAmount(value, { max } = {}) {
  const amount = parseFloat(value);
  if (!value || Number.isNaN(amount) || amount <= 0) {
    return "Enter a valid amount greater than 0.";
  }
  if (typeof max === "number" && amount > max) {
    return "Amount exceeds the available balance.";
  }
  return "";
}
