export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone);
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return re.test(password);
};

export const validatePIN = (pin) => {
  const re = /^[1-9][0-9]{5}$/;
  return re.test(pin);
};

export const validatePAN = (pan) => {
  const re = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return re.test(pan);
};

export const validateAadhar = (aadhar) => {
  const re = /^\d{12}$/;
  return re.test(aadhar);
};

export const validateGST = (gst) => {
  const re = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return re.test(gst);
};

export const validateIFSC = (ifsc) => {
  const re = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return re.test(ifsc);
};

export const validateAccountNumber = (account) => {
  const re = /^\d{9,18}$/;
  return re.test(account);
};

export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateDate = (date) => {
  const d = new Date(date);
  return d instanceof Date && !isNaN(d);
};

export const validateFutureDate = (date) => {
  const d = new Date(date);
  const now = new Date();
  return d > now;
};

export const validateNumber = (num, min, max) => {
  if (isNaN(num)) return false;
  if (min !== undefined && num < min) return false;
  if (max !== undefined && num > max) return false;
  return true;
};

export const validateString = (str, minLength, maxLength) => {
  if (typeof str !== 'string') return false;
  if (minLength && str.length < minLength) return false;
  if (maxLength && str.length > maxLength) return false;
  return true;
};

export const validateArray = (arr, minLength, maxLength) => {
  if (!Array.isArray(arr)) return false;
  if (minLength && arr.length < minLength) return false;
  if (maxLength && arr.length > maxLength) return false;
  return true;
};

export const validateObject = (obj, requiredFields = []) => {
  if (typeof obj !== 'object' || obj === null) return false;
  return requiredFields.every(field => obj.hasOwnProperty(field) && obj[field] !== null && obj[field] !== undefined);
};