import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box, Alert, CircularProgress, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock, School, TrendingUp } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import '../../index.css';

const Login = () => {
    const location = useLocation();
    const [email, setEmail] = useState(location.state?.email || '');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(location.state?.message || '');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    // Clear the location state after reading it
    useEffect(() => {
        if (location.state) {
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const user = await login(email, password);
            const routes = { student: '/student/dashboard', recruiter: '/recruiter/dashboard', admin: '/admin/dashboard' };
            navigate(routes[user.role] || '/');
        } catch (err) {
            setError(err.message || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const particles = Array.from({ length: 20 }, (_, i) => (
        <div key={i} className="particle" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 20}s`, animationDuration: `${15 + Math.random() * 10}s` }} />
    ));

    return (
        <Box className="auth-background">
            <div className="particles">{particles}</div>

            <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, py: 4 }}>
                <Box className="glass-card fade-in" sx={{ width: '100%', maxWidth: 440, p: { xs: 3, sm: 5 } }}>
                    {/* Logo & Header */}
                    <Box textAlign="center" mb={4}>
                        <Box className="logo-icon" sx={{ width: 80, height: 80, borderRadius: '24px', background: 'linear-gradient(135deg, #819A91 0%, #6B8F71 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, boxShadow: '0 10px 40px rgba(129, 154, 145, 0.4)' }}>
                            <School sx={{ fontSize: 40, color: '#EEEFE0' }} />
                        </Box>
                        <Typography variant="h4" fontWeight="800" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #A7C1A8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>Welcome Back</Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Sign in to access your placement portal</Typography>
                    </Box>

                    {/* Success Alert (from registration) */}
                    {success && (
                        <Alert severity="success" sx={{ mb: 3, borderRadius: 2, background: 'rgba(107, 143, 113, 0.15)', border: '1px solid rgba(107, 143, 113, 0.3)', color: '#A7C1A8' }}>{success}</Alert>
                    )}

                    {/* Error Alert */}
                    {error && (
                        <Alert severity="error" sx={{ mb: 3, borderRadius: 2, background: 'rgba(193, 123, 123, 0.15)', border: '1px solid rgba(193, 123, 123, 0.3)', color: '#E5B5B5' }}>{error}</Alert>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit}>
                        <TextField fullWidth label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required margin="normal"
                            InputProps={{ startAdornment: <InputAdornment position="start"><Email sx={{ color: 'rgba(238, 239, 224, 0.5)' }} /></InputAdornment>, className: 'custom-input' }}
                            InputLabelProps={{ sx: { color: 'rgba(238, 239, 224, 0.6)' } }} sx={{ mb: 2 }} />

                        <TextField fullWidth label="Password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required margin="normal"
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><Lock sx={{ color: 'rgba(238, 239, 224, 0.5)' }} /></InputAdornment>,
                                endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>,
                                className: 'custom-input'
                            }}
                            InputLabelProps={{ sx: { color: 'rgba(238, 239, 224, 0.6)' } }} sx={{ mb: 3 }} />

                        <Button type="submit" fullWidth variant="contained" size="large" disabled={loading} className="gradient-btn" sx={{ py: 1.5 }}>
                            {loading ? <CircularProgress size={24} sx={{ color: '#EEEFE0' }} /> : 'Sign In'}
                        </Button>
                    </form>

                    {/* Divider */}
                    <Box sx={{ display: 'flex', alignItems: 'center', my: 3, gap: 2 }}>
                        <Box sx={{ flex: 1, height: '1px', background: 'rgba(167, 193, 168, 0.2)' }} />
                        <Typography sx={{ color: 'rgba(238, 239, 224, 0.4)', fontSize: 14 }}>New to Placement Portal?</Typography>
                        <Box sx={{ flex: 1, height: '1px', background: 'rgba(167, 193, 168, 0.2)' }} />
                    </Box>

                    {/* Register Link */}
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)', mb: 2 }}>
                            <Link to="/register" className="animated-link" style={{ fontWeight: 600 }}>Create an Account</Link>
                        </Typography>

                        <Button
                            component={Link}
                            to="/placement-gallery"
                            variant="outlined"
                            startIcon={<TrendingUp />}
                            fullWidth
                            sx={{
                                py: 1,
                                borderColor: 'rgba(129, 154, 145, 0.4)',
                                color: '#A7C1A8',
                                borderRadius: 2,
                                '&:hover': {
                                    borderColor: '#819A91',
                                    background: 'rgba(129, 154, 145, 0.1)'
                                }
                            }}
                        >
                            View Placement Gallery
                        </Button>
                    </Box>

                    {/* Demo Accounts */}
                    <Box sx={{ mt: 4, p: 2, borderRadius: 3, background: 'rgba(129, 154, 145, 0.1)', border: '1px solid rgba(129, 154, 145, 0.2)' }}>
                        <Typography variant="subtitle2" sx={{ color: '#A7C1A8', mb: 1.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Lock sx={{ fontSize: 16 }} /> Demo Accounts (Click to Fill)
                        </Typography>
                        
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            {[
                                { label: 'Admin', email: 'admin@gmail.com', pass: 'admin@123', color: '#B5C9C0' },
                                { label: 'Student', email: 'student1@placement.edu', pass: 'Test1234', color: '#A7C1A8' },
                                { label: 'Recruiter', email: 'recruiter1@google.com', pass: 'Test1234', color: '#819A91' },
                                { label: 'TCS', email: 'hr@tcs.com', pass: 'Test1234', color: '#6B8F71' },
                                { label: 'Wipro', email: 'hr@wipro.com', pass: 'Test@12345', color: '#5E7D63' }
                            ].map((acc) => (
                                <Box key={acc.label} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: acc.color, fontWeight: 700, display: 'block' }}>{acc.label}:</Typography>
                                        <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.6) #EEEFE0', fontSize: '0.7rem' }}>{acc.email} ({acc.pass})</Typography>
                                    </Box>
                                    <Button
                                        size="small"
                                        onClick={() => { setEmail(acc.email); setPassword(acc.pass); }}
                                        sx={{
                                            minWidth: '60px',
                                            height: '24px',
                                            fontSize: '0.65rem',
                                            color: '#EEEFE0',
                                            background: 'rgba(129, 154, 145, 0.2)',
                                            borderRadius: '6px',
                                            textTransform: 'none',
                                            '&:hover': { background: acc.color, color: '#1A1D1A' }
                                        }}
                                    >
                                        Fill
                                    </Button>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Login;
