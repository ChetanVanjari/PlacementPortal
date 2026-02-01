import { Component } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        // Log to error reporting service in production
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '100vh',
                        background: '#0f172a',
                        p: 4,
                        textAlign: 'center',
                    }}
                >
                    <Box
                        sx={{
                            width: 100,
                            height: 100,
                            borderRadius: '50%',
                            background: 'rgba(239, 68, 68, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 4,
                        }}
                    >
                        <ErrorOutline sx={{ fontSize: 50, color: '#ef4444' }} />
                    </Box>
                    <Typography variant="h4" fontWeight="700" sx={{ color: 'white', mb: 2 }}>
                        Something went wrong
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 4, maxWidth: 500 }}>
                        An unexpected error occurred. Our team has been notified. Please try refreshing the page.
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={this.handleRetry}
                        sx={{
                            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                            px: 4,
                            py: 1.5,
                        }}
                    >
                        Try Again
                    </Button>
                    {import.meta.env.DEV && this.state.error && (
                        <Box sx={{ mt: 4, p: 2, bgcolor: 'rgba(0,0,0,0.3)', borderRadius: 2, maxWidth: 600, textAlign: 'left' }}>
                            <Typography variant="body2" sx={{ color: '#ef4444', fontFamily: 'monospace' }}>
                                {this.state.error.toString()}
                            </Typography>
                        </Box>
                    )}
                </Box>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
