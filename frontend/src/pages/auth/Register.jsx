import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box, Alert, CircularProgress, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock, School, Business, Person, CheckCircle } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import '../../index.css';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const getPasswordStrength = () => {
        if (!password) return 0;
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!role) { setError('Please select a role'); return; }
        if (password !== confirmPassword) { setError('Passwords do not match'); return; }
        if (password.length < 8) { setError('Password must be at least 8 characters'); return; }

        setLoading(true);
        try {
            await register(email, password, role);
            // Redirect to login page with success message
            navigate('/login', {
                state: {
                    message: 'Registration successful! Please login with your credentials.',
                    email: email
                }
            });
        } catch (err) {
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const particles = Array.from({ length: 15 }, (_, i) => (
        <div key={i} className="particle" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 20}s`, animationDuration: `${15 + Math.random() * 10}s` }} />
    ));

    const passwordStrength = getPasswordStrength();

    return (
        <Box className="auth-background">
            <div className="particles">{particles}</div>

            <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, py: 4 }}>
                <Box className="glass-card fade-in" sx={{ width: '100%', maxWidth: 500, p: { xs: 3, sm: 5 } }}>
                    {/* Logo & Header */}
                    <Box textAlign="center" mb={4}>
                        <Box className="logo-icon" sx={{ width: 80, height: 80, borderRadius: '24px', background: 'linear-gradient(135deg, #6B8F71 0%, #819A91 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, boxShadow: '0 10px 40px rgba(107, 143, 113, 0.4)' }}>
                            <Person sx={{ fontSize: 40, color: '#EEEFE0' }} />
                        </Box>
                        <Typography variant="h4" fontWeight="800" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #A7C1A8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>Create Account</Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Join the Placement Portal community</Typography>
                    </Box>

                    {error && (
                        <Alert severity="error" sx={{ mb: 3, borderRadius: 2, background: 'rgba(193, 123, 123, 0.15)', border: '1px solid rgba(193, 123, 123, 0.3)', color: '#E5B5B5' }}>{error}</Alert>
                    )}

                    {/* Role Selection */}
                    <Typography variant="subtitle2" sx={{ color: 'rgba(238, 239, 224, 0.7)', mb: 1.5 }}>I am a...</Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
                        <Box className={`role-card ${role === 'student' ? 'selected' : ''}`} onClick={() => setRole('student')} sx={{ position: 'relative' }}>
                            <School sx={{ fontSize: 32, color: role === 'student' ? '#819A91' : 'rgba(238, 239, 224, 0.5)', mb: 1 }} />
                            <Typography fontWeight="600" sx={{ color: role === 'student' ? '#EEEFE0' : 'rgba(238, 239, 224, 0.7)' }}>Student</Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>Looking for jobs</Typography>
                            {role === 'student' && <CheckCircle sx={{ position: 'absolute', top: 12, right: 12, color: '#819A91', fontSize: 20 }} />}
                        </Box>
                        <Box className={`role-card ${role === 'recruiter' ? 'selected' : ''}`} onClick={() => setRole('recruiter')} sx={{ position: 'relative' }}>
                            <Business sx={{ fontSize: 32, color: role === 'recruiter' ? '#6B8F71' : 'rgba(238, 239, 224, 0.5)', mb: 1 }} />
                            <Typography fontWeight="600" sx={{ color: role === 'recruiter' ? '#EEEFE0' : 'rgba(238, 239, 224, 0.7)' }}>Recruiter</Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>Hiring talent</Typography>
                            {role === 'recruiter' && <CheckCircle sx={{ position: 'absolute', top: 12, right: 12, color: '#6B8F71', fontSize: 20 }} />}
                        </Box>
                    </Box>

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
                            InputLabelProps={{ sx: { color: 'rgba(238, 239, 224, 0.6)' } }} />

                        {/* Password Strength Indicator */}
                        {password && (
                            <Box className="password-strength">
                                {[1, 2, 3, 4].map((level) => (
                                    <Box key={level} className={`strength-bar ${passwordStrength >= level ? (passwordStrength <= 2 ? 'weak' : passwordStrength === 3 ? 'medium' : 'strong') : ''}`} />
                                ))}
                            </Box>
                        )}

                        <TextField fullWidth label="Confirm Password" type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required margin="normal" error={confirmPassword && password !== confirmPassword} helperText={confirmPassword && password !== confirmPassword ? 'Passwords do not match' : ''}
                            InputProps={{ startAdornment: <InputAdornment position="start"><Lock sx={{ color: 'rgba(238, 239, 224, 0.5)' }} /></InputAdornment>, className: 'custom-input' }}
                            InputLabelProps={{ sx: { color: 'rgba(238, 239, 224, 0.6)' } }} sx={{ mb: 3 }} />

                        <Button type="submit" fullWidth variant="contained" size="large" disabled={loading || !role} className="gradient-btn" sx={{ py: 1.5 }}>
                            {loading ? <CircularProgress size={24} sx={{ color: '#EEEFE0' }} /> : `Create ${role ? role.charAt(0).toUpperCase() + role.slice(1) : ''} Account`}
                        </Button>
                    </form>

                    <Box sx={{ display: 'flex', alignItems: 'center', my: 3, gap: 2 }}>
                        <Box sx={{ flex: 1, height: '1px', background: 'rgba(167, 193, 168, 0.2)' }} />
                        <Typography sx={{ color: 'rgba(238, 239, 224, 0.4)', fontSize: 14 }}>Already registered?</Typography>
                        <Box sx={{ flex: 1, height: '1px', background: 'rgba(167, 193, 168, 0.2)' }} />
                    </Box>

                    <Typography textAlign="center" sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>
                        <Link to="/login" className="animated-link" style={{ fontWeight: 600 }}>Sign In Instead</Link>
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Register;
