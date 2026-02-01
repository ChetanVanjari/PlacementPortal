import { Box, Typography } from '@mui/material';
import { SentimentDissatisfied } from '@mui/icons-material';

const EmptyState = ({ icon: Icon = SentimentDissatisfied, title = 'No data found', message }) => {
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
            <Icon sx={{ fontSize: 64, color: 'rgba(255,255,255,0.2)', mb: 2 }} />
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.5)', mb: 1 }}>
                {title}
            </Typography>
            {message && (
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', maxWidth: 400 }}>
                    {message}
                </Typography>
            )}
        </Box>
    );
};

export default EmptyState;
