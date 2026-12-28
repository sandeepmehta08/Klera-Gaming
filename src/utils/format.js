export const formatNumber = (value) => Math.round(value).toLocaleString("en-IN");

/** Whole amounts stay short (₹500); anything else shows both paise digits (₹98,765.50). */
export const formatRupees = (value) => {
  const digits = Number.isInteger(Math.round(value * 100) / 100) ? 0 : 2;
  return `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
};
