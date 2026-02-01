import { Box, Typography, Button } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

const ErrorState = ({ message = 'Something went wrong', onRetry }) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                py: 8,
                textAlign: 'center',
            }}
        >
            <Box
                sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                }}
            >
                <ErrorOutline sx={{ fontSize: 40, color: '#ef4444' }} />
            </Box>
            <Typography variant="h6" sx={{ color: 'white', mb: 1 }}>
                Oops!
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', mb: 3, maxWidth: 400 }}>
                {message}
            </Typography>
            {onRetry && (
                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={onRetry}
                    sx={{
                        borderColor: 'rgba(99, 102, 241, 0.5)',
                        color: '#818cf8',
                        '&:hover': {
                            borderColor: '#6366f1',
                            background: 'rgba(99, 102, 241, 0.1)',
                        },
                    }}
                >
                    Try Again
                </Button>
            )}
        </Box>
    );
};

export default ErrorState;
