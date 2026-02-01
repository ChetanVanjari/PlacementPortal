const multer = require('multer');
const path = require('path');
const fs = require('fs');

/**
 * File Upload Middleware
 * Configures Multer for local file system storage
 */

// Ensure upload directories exist
const ensureDirectoryExists = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`📁 Created directory: ${dirPath}`);
    }
};

// Create upload directories
ensureDirectoryExists('uploads/resumes');
ensureDirectoryExists('uploads/photos');

/**
 * Storage configuration for resumes
 */
const resumeStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/resumes/');
    },
    filename: (req, file, cb) => {
        // Generate unique filename: resume-{timestamp}-{random}.pdf
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, `resume-${uniqueSuffix}${ext}`);
    }
});

/**
 * Storage configuration for photos
 */
const photoStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/photos/');
    },
    filename: (req, file, cb) => {
        // Generate unique filename: photo-{timestamp}-{random}.jpg
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, `photo-${uniqueSuffix}${ext}`);
    }
});

/**
 * File filter for resumes (PDF only)
 */
const resumeFileFilter = (req, file, cb) => {
    const allowedMimeTypes = ['application/pdf'];
    const allowedExtensions = ['.pdf'];

    const ext = path.extname(file.originalname).toLowerCase();
    const mimeType = file.mimetype;

    if (allowedMimeTypes.includes(mimeType) && allowedExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed for resumes'), false);
    }
};

/**
 * File filter for photos (JPG, PNG only)
 */
const photoFileFilter = (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const allowedExtensions = ['.jpg', '.jpeg', '.png'];

    const ext = path.extname(file.originalname).toLowerCase();
    const mimeType = file.mimetype;

    if (allowedMimeTypes.includes(mimeType) && allowedExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG and PNG files are allowed for photos'), false);
    }
};

/**
 * Multer configuration for resume uploads
 * - Max size: 5MB
 * - File type: PDF only
 */
exports.uploadResume = multer({
    storage: resumeStorage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: resumeFileFilter
}).single('resume'); // Field name: 'resume'

/**
 * Multer configuration for photo uploads
 * - Max size: 2MB
 * - File type: JPG, PNG only
 */
exports.uploadPhoto = multer({
    storage: photoStorage,
    limits: {
        fileSize: 2 * 1024 * 1024 // 2MB
    },
    fileFilter: photoFileFilter
}).single('photo'); // Field name: 'photo'

/**
 * Delete file helper
 * @param {String} filePath - Path to file to delete
 */
exports.deleteFile = (filePath) => {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`🗑️  Deleted file: ${filePath}`);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error deleting file:', error);
        return false;
    }
};
