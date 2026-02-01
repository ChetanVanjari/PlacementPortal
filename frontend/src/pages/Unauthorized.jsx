import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
    return (
        <Container maxWidth="sm">
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                minHeight="100vh"
                textAlign="center"
            >
                <Typography variant="h1" color="error" gutterBottom>
                    403
                </Typography>
                <Typography variant="h5" gutterBottom>
                    Access Denied
                </Typography>
                <Typography variant="body1" color="text.secondary" mb={3}>
                    You don't have permission to access this page.
                </Typography>
                <Button component={Link} to="/" variant="contained">
                    Go Home
                </Button>
            </Box>
        </Container>
    );
};

export default Unauthorized;
