const path = require('path');

/**
 * File Helper Utilities
 */

/**
 * Generate file URL for serving static files
 * @param {String} filePath - Relative file path (e.g., 'uploads/resumes/resume-123.pdf')
 * @returns {String} Full URL path
 */
exports.generateFileUrl = (filePath) => {
    if (!filePath) return null;

    // Remove leading slash if present
    const cleanPath = filePath.startsWith('/') ? filePath.substring(1) : filePath;

    // Return URL-friendly path
    return `/${cleanPath}`;
};

/**
 * Get file extension
 * @param {String} filename - File name
 * @returns {String} File extension (e.g., '.pdf')
 */
exports.getFileExtension = (filename) => {
    return path.extname(filename).toLowerCase();
};

/**
 * Validate file size
 * @param {Number} size - File size in bytes
 * @param {Number} maxSize - Maximum allowed size in bytes
 * @returns {Boolean} True if valid
 */
exports.isFileSizeValid = (size, maxSize) => {
    return size <= maxSize;
};

/**
 * Format file size for display
 * @param {Number} bytes - File size in bytes
 * @returns {String} Formatted size (e.g., '2.5 MB')
 */
exports.formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};
