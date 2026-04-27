/**
 * Validation Utilities
 * Production-level input validation helpers
 */

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

class Validator {
  private errors: ValidationError[] = [];

  /**
   * Email validation
   */
  static isEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * URL validation
   */
  static isUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Phone validation (international format)
   */
  static isPhone(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  /**
   * Strong password validation
   */
  static isStrongPassword(password: string): {
    isStrong: boolean;
    feedback: string[];
  } {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) score++;
    else feedback.push('At least 8 characters');

    if (/[a-z]/.test(password)) score++;
    else feedback.push('At least one lowercase letter');

    if (/[A-Z]/.test(password)) score++;
    else feedback.push('At least one uppercase letter');

    if (/\d/.test(password)) score++;
    else feedback.push('At least one number');

    if (/[!@#$%^&*]/.test(password)) score++;
    else feedback.push('At least one special character (!@#$%^&*)');

    return {
      isStrong: score >= 4,
      feedback,
    };
  }

  /**
   * String length validation
   */
  static isLengthValid(
    str: string,
    min?: number,
    max?: number
  ): boolean {
    if (min && str.length < min) return false;
    if (max && str.length > max) return false;
    return true;
  }

  /**
   * Required field validation
   */
  static isRequired(value: any): boolean {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }

  /**
   * Number range validation
   */
  static isInRange(
    value: number,
    min?: number,
    max?: number
  ): boolean {
    if (min !== undefined && value < min) return false;
    if (max !== undefined && value > max) return false;
    return true;
  }

  /**
   * Enum validation
   */
  static isEnum<T>(value: any, enumValues: T[]): boolean {
    return enumValues.includes(value);
  }

  /**
   * Date validation
   */
  static isValidDate(date: any): boolean {
    if (!(date instanceof Date)) return false;
    return !isNaN(date.getTime());
  }

  /**
   * Credit card validation (Luhn algorithm)
   */
  static isValidCreditCard(cardNumber: string): boolean {
    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;

    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i], 10);

      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }

  /**
   * Batch validation using a validation schema
   */
  static validate(
    data: Record<string, any>,
    schema: Record<string, { type: string; required?: boolean; min?: number; max?: number }>
  ): ValidationResult {
    const errors: ValidationError[] = [];

    Object.entries(schema).forEach(([field, rules]) => {
      const value = data[field];

      // Check required
      if (rules.required && !Validator.isRequired(value)) {
        errors.push({
          field,
          message: `${field} is required`,
        });
        return;
      }

      // Skip further validation if not required and empty
      if (!rules.required && !Validator.isRequired(value)) {
        return;
      }

      // Type-specific validation
      switch (rules.type) {
        case 'email':
          if (!Validator.isEmail(value)) {
            errors.push({
              field,
              message: `${field} must be a valid email`,
            });
          }
          break;
        case 'url':
          if (!Validator.isUrl(value)) {
            errors.push({
              field,
              message: `${field} must be a valid URL`,
            });
          }
          break;
        case 'phone':
          if (!Validator.isPhone(value)) {
            errors.push({
              field,
              message: `${field} must be a valid phone number`,
            });
          }
          break;
        case 'string':
          if (typeof value !== 'string') {
            errors.push({
              field,
              message: `${field} must be a string`,
            });
          }
          break;
        case 'number':
          if (typeof value !== 'number') {
            errors.push({
              field,
              message: `${field} must be a number`,
            });
          }
          break;
      }

      // Range validation
      if (rules.min && typeof value === 'string' && value.length < rules.min) {
        errors.push({
          field,
          message: `${field} must be at least ${rules.min} characters`,
        });
      }

      if (rules.max && typeof value === 'string' && value.length > rules.max) {
        errors.push({
          field,
          message: `${field} must be at most ${rules.max} characters`,
        });
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export const validator = Validator;
