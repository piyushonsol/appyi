class SecurityUtils {
  static PASSWORD_REQUIREMENTS = {
    minLength: 8,
    maxLength: 20,
    requireUppercase: process.env.REQUIRE_UPPERCASE === "true" || false,
    requireLowercase: process.env.REQUIRE_LOWERCASE === "true" || false,
    requireNumbers: process.env.REQUIRE_NUMBERS === "true" || false,
    requireSpecialCharacters:
      process.env.REQUIRE_SPECIAL_CHARACTERS === "true" || false,
  };

  static validatePassword(password) {
    let errors = [];
    const {
      minLength,
      maxLength,
      requireUppercase,
      requireLowercase,
      requireNumbers,
      requireSpecialCharacters,
    } = SecurityUtils.PASSWORD_REQUIREMENTS;
    if (!password) {
      errors.push("Password is required.");
      return {
        success: false,
      };
    }

    if (password.length < minLength || password.length > maxLength) {
      errors.push(
        `Password must be between ${minLength} and ${maxLength} characters long.`,
      );
    }

    if (requireUppercase && !/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter.");
    }

    if (requireLowercase && !/[a-z]/.test(password)) {
      errors.push("Password must contain at least one lowercase letter.");
    }

    if (requireNumbers && !/[0-9]/.test(password)) {
      errors.push("Password must contain at least one number.");
    }

    if (requireSpecialCharacters && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push("Password must contain at least one special character.");
    }

    return {
      success: errors.length === 0,
      errors,
    };
  }
}

export default SecurityUtils;
