import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, TextField, Button, Alert, CircularProgress, InputAdornment } from '@mui/material';
import { Business, Language, Person, Phone, Work } from '@mui/icons-material';
import { recruiterService } from '../../services';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [formData, setFormData] = useState({ company_name: '', company_website: '', contact_person: '', designation: '', phone: '' });

    useEffect(() => { loadProfile(); }, []);

    const loadProfile = async () => {
        try {
            const response = await recruiterService.getProfile();
            if (response.success) {
                setProfile(response.data);
                setFormData({ company_name: response.data.company_name || '', company_website: response.data.company_website || '', contact_person: response.data.contact_person || '', designation: response.data.designation || '', phone: response.data.phone || '' });
            }
        } catch (error) { setMessage({ type: 'error', text: 'Failed to load profile' }); } finally { setLoading(false); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            const response = await recruiterService.updateProfile(formData);
            if (response.success) { setProfile(response.data); setMessage({ type: 'success', text: 'Profile updated!' }); }
        } catch (error) { setMessage({ type: 'error', text: 'Failed to update profile' }); } finally { setSaving(false); }
    };

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>;

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #fff 0%, #6ee7b7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 4 }}>Company Profile</Typography>

            {message.text && <Alert severity={message.type} onClose={() => setMessage({ type: '', text: '' })} sx={{ mb: 3 }}>{message.text}</Alert>}

            <Paper sx={{ p: 4, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                {!profile?.is_verified && (
                    <Alert severity="warning" sx={{ mb: 3 }}>Your account is pending verification by admin. Some features may be limited.</Alert>
                )}
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Company Name" value={formData.company_name} onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                                InputProps={{ startAdornment: <InputAdornment position="start"><Business sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>, className: 'custom-input' }} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Company Website" value={formData.company_website} onChange={(e) => setFormData({ ...formData, company_website: e.target.value })}
                                InputProps={{ startAdornment: <InputAdornment position="start"><Language sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>, className: 'custom-input' }} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Contact Person" value={formData.contact_person} onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                                InputProps={{ startAdornment: <InputAdornment position="start"><Person sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>, className: 'custom-input' }} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Designation" value={formData.designation} onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                InputProps={{ startAdornment: <InputAdornment position="start"><Work sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>, className: 'custom-input' }} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                InputProps={{ startAdornment: <InputAdornment position="start"><Phone sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>, className: 'custom-input' }} />
                        </Grid>
                        <Grid item xs={12}>
                            <Button type="submit" variant="contained" size="large" disabled={saving} sx={{ background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)', minWidth: 200, py: 1.5 }}>
                                {saving ? <CircularProgress size={24} color="inherit" /> : 'Save Changes'}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Box>
    );
};

export default Profile;
