// Validation utility functions

// Email validation
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Password validation (min 8 chars, 1 uppercase, 1 number)
export const isValidPassword = (password) => {
    const minLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return minLength && hasUppercase && hasNumber;
};

// Phone validation (10 digits)
export const isValidPhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone.replace(/[- ]/g, ''));
};

// CGPA validation (0-10)
export const isValidCGPA = (cgpa) => {
    const num = parseFloat(cgpa);
    return !isNaN(num) && num >= 0 && num <= 10;
};

// Required field validation
export const isRequired = (value) => {
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return value !== null && value !== undefined;
};

// URL validation
export const isValidURL = (url) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

// Form validator helper
export const validateForm = (values, rules) => {
    const errors = {};

    for (const [field, fieldRules] of Object.entries(rules)) {
        const value = values[field];

        for (const rule of fieldRules) {
            if (rule.required && !isRequired(value)) {
                errors[field] = rule.message || `${field} is required`;
                break;
            }
            if (rule.email && value && !isValidEmail(value)) {
                errors[field] = rule.message || 'Invalid email address';
                break;
            }
            if (rule.password && value && !isValidPassword(value)) {
                errors[field] = rule.message || 'Password must be 8+ chars with uppercase and number';
                break;
            }
            if (rule.phone && value && !isValidPhone(value)) {
                errors[field] = rule.message || 'Invalid phone number';
                break;
            }
            if (rule.cgpa && value && !isValidCGPA(value)) {
                errors[field] = rule.message || 'CGPA must be between 0 and 10';
                break;
            }
            if (rule.url && value && !isValidURL(value)) {
                errors[field] = rule.message || 'Invalid URL';
                break;
            }
            if (rule.minLength && value && value.length < rule.minLength) {
                errors[field] = rule.message || `Minimum ${rule.minLength} characters required`;
                break;
            }
            if (rule.match && value !== values[rule.match]) {
                errors[field] = rule.message || 'Values do not match';
                break;
            }
            if (rule.custom && !rule.custom(value, values)) {
                errors[field] = rule.message || 'Invalid value';
                break;
            }
        }
    }

    return errors;
};

// Common validation rules
export const validationRules = {
    login: {
        email: [{ required: true }, { email: true }],
        password: [{ required: true }],
    },
    register: {
        email: [{ required: true }, { email: true }],
        password: [{ required: true }, { password: true }],
        confirmPassword: [{ required: true }, { match: 'password', message: 'Passwords do not match' }],
        role: [{ required: true }],
    },
    studentProfile: {
        full_name: [{ required: true, message: 'Name is required' }],
        enrollment_number: [{ required: true }],
        department: [{ required: true }],
        graduation_year: [{ required: true }],
        cgpa: [{ cgpa: true }],
        phone: [{ phone: true }],
    },
    jobPosting: {
        title: [{ required: true }],
        description: [{ required: true, minLength: 50, message: 'Description must be at least 50 characters' }],
        location: [{ required: true }],
        package: [{ required: true }],
        application_deadline: [{ required: true }],
    },
};
