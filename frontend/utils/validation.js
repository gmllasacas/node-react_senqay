/**
 * Validation rules for the contact form (compatible with react-hook-form).
 */
export const CONTACT_VALIDATION_RULES = {
  first_name: { required: true, maxLength: 80 },
  last_name: { required: true, maxLength: 100 },
  email: { required: true, pattern: /^\S+@\S+$/i },
  phone: { maxLength: 12 },
  message: { required: true, maxLength: 998 }
};
