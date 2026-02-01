const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { testConnection } = require('./config/database');
const routes = require('./routes');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

/**
 * Middleware Configuration
 */

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175'
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (mobile apps, curl, etc.)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    credentials: true
}));

// Serve static files (uploaded files)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Request logger (development only)
if (process.env.NODE_ENV === 'development') {
    app.use((req, res, next) => {
        console.log(`${req.method} ${req.path}`);
        next();
    });
}

/**
 * Routes
 */
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Placement Portal API',
        version: '1.0.0',
        endpoints: {
            test: '/api/test',
            health: '/api/test/health'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.path
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

/**
 * Server Initialization
 */
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        // Test database connection
        console.log('🔄 Testing database connection...');
        const dbConnected = await testConnection();

        if (!dbConnected) {
            console.error('⚠️  Warning: Database connection failed. Server will start but database operations will not work.');
            console.log('💡 Make sure PostgreSQL is running and database credentials in .env are correct.');
        }

        // Start server
        app.listen(PORT, () => {
            console.log('');
            console.log('═══════════════════════════════════════════════════════');
            console.log('  🚀 Placement Portal Backend Server');
            console.log('═══════════════════════════════════════════════════════');
            console.log(`  ✅ Server running on port ${PORT}`);
            console.log(`  🌍 Environment: ${process.env.NODE_ENV}`);
            console.log(`  📡 API URL: http://localhost:${PORT}/api`);
            console.log(`  💚 Health Check: http://localhost:${PORT}/api/test/health`);
            console.log('═══════════════════════════════════════════════════════');
            console.log('');
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

// Start the server
startServer();

module.exports = app;
