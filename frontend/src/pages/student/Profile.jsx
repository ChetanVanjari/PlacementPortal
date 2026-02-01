import { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    TextField,
    Button,
    Avatar,
    Chip,
    IconButton,
    Alert,
    CircularProgress,
    InputAdornment,
} from '@mui/material';
import {
    Person,
    Email,
    Phone,
    School,
    CalendarMonth,
    Grade,
    Upload,
    CloudUpload,
    CheckCircle,
    Description,
    CameraAlt,
} from '@mui/icons-material';
import { studentService } from '../../services';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploadingResume, setUploadingResume] = useState(false);
    const [uploadingPhoto, setUploadingPhoto] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [formData, setFormData] = useState({
        full_name: '',
        enrollment_number: '',
        department: '',
        graduation_year: '',
        cgpa: '',
        phone: '',
        skills: [],
    });
    const [skillInput, setSkillInput] = useState('');

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const response = await studentService.getProfile();
            if (response.success) {
                setProfile(response.data);
                setFormData({
                    full_name: response.data.full_name || '',
                    enrollment_number: response.data.enrollment_number || '',
                    department: response.data.department || '',
                    graduation_year: response.data.graduation_year || '',
                    cgpa: response.data.cgpa || '',
                    phone: response.data.phone || '',
                    skills: response.data.skills || [],
                });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to load profile' });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAddSkill = () => {
        if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
            setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
            setSkillInput('');
        }
    };

    const handleRemoveSkill = (skill) => {
        setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            const response = await studentService.updateProfile(formData);
            if (response.success) {
                setProfile(response.data);
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.message || 'Failed to update profile' });
        } finally {
            setSaving(false);
        }
    };

    const handleResumeUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            setMessage({ type: 'error', text: 'Only PDF files are allowed for resume' });
            return;
        }

        setUploadingResume(true);
        try {
            const response = await studentService.uploadResume(file);
            if (response.success) {
                setProfile({ ...profile, resume_url: response.data.url });
                setMessage({ type: 'success', text: 'Resume uploaded successfully!' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to upload resume' });
        } finally {
            setUploadingResume(false);
        }
    };

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
            setMessage({ type: 'error', text: 'Only JPG/PNG files are allowed for photo' });
            return;
        }

        setUploadingPhoto(true);
        try {
            const response = await studentService.uploadPhoto(file);
            if (response.success) {
                setProfile({ ...profile, photo_url: response.data.url });
                setMessage({ type: 'success', text: 'Photo uploaded successfully!' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to upload photo' });
        } finally {
            setUploadingPhoto(false);
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography
                variant="h4"
                fontWeight="700"
                sx={{
                    background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 1,
                }}
            >
                My Profile
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}>
                Manage your profile information and documents
            </Typography>

            {message.text && (
                <Alert
                    severity={message.type}
                    onClose={() => setMessage({ type: '', text: '' })}
                    sx={{
                        mb: 3,
                        borderRadius: 2,
                        background: message.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                        border: `1px solid ${message.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
                    }}
                >
                    {message.text}
                </Alert>
            )}

            <Grid container spacing={3}>
                {/* Profile Photo & Resume Section */}
                <Grid item xs={12} md={4}>
                    <Paper
                        sx={{
                            p: 3,
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 3,
                            textAlign: 'center',
                        }}
                    >
                        {/* Photo Upload */}
                        <Box sx={{ position: 'relative', display: 'inline-block', mb: 3 }}>
                            <Avatar
                                src={profile?.photo_url ? `http://localhost:5001${profile.photo_url}` : null}
                                sx={{
                                    width: 150,
                                    height: 150,
                                    bgcolor: '#6366f1',
                                    fontSize: 48,
                                    border: '4px solid rgba(99,102,241,0.3)',
                                }}
                            >
                                {formData.full_name?.charAt(0) || 'S'}
                            </Avatar>
                            <IconButton
                                component="label"
                                disabled={uploadingPhoto}
                                sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    color: 'white',
                                    '&:hover': { background: 'linear-gradient(135deg, #5558e8, #7c4fe0)' },
                                }}
                            >
                                {uploadingPhoto ? <CircularProgress size={20} color="inherit" /> : <CameraAlt />}
                                <input type="file" hidden accept="image/jpeg,image/png" onChange={handlePhotoUpload} />
                            </IconButton>
                        </Box>

                        <Typography variant="h6" fontWeight="600" sx={{ color: 'white' }}>
                            {formData.full_name || 'Your Name'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 3 }}>
                            {formData.department || 'Department'}
                        </Typography>

                        {/* Resume Upload */}
                        <Box
                            sx={{
                                p: 3,
                                borderRadius: 2,
                                border: '2px dashed rgba(99,102,241,0.3)',
                                background: 'rgba(99,102,241,0.05)',
                            }}
                        >
                            {profile?.resume_url ? (
                                <Box>
                                    <CheckCircle sx={{ color: '#10b981', fontSize: 40, mb: 1 }} />
                                    <Typography variant="body2" sx={{ color: '#10b981', mb: 2 }}>
                                        Resume Uploaded
                                    </Typography>
                                    <Button
                                        size="small"
                                        href={`http://localhost:5001${profile.resume_url}`}
                                        target="_blank"
                                        sx={{ color: '#6366f1' }}
                                    >
                                        View Resume
                                    </Button>
                                </Box>
                            ) : (
                                <Box>
                                    <Description sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 40, mb: 1 }} />
                                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 2 }}>
                                        No resume uploaded
                                    </Typography>
                                </Box>
                            )}
                            <Button
                                component="label"
                                variant="outlined"
                                startIcon={uploadingResume ? <CircularProgress size={16} /> : <CloudUpload />}
                                disabled={uploadingResume}
                                sx={{
                                    mt: 1,
                                    borderColor: 'rgba(99,102,241,0.5)',
                                    color: '#818cf8',
                                    '&:hover': { borderColor: '#6366f1' },
                                }}
                            >
                                {profile?.resume_url ? 'Update Resume' : 'Upload Resume'}
                                <input type="file" hidden accept=".pdf" onChange={handleResumeUpload} />
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Profile Form */}
                <Grid item xs={12} md={8}>
                    <Paper
                        sx={{
                            p: 3,
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 3,
                        }}
                    >
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"><Person sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>,
                                            className: 'custom-input'
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Enrollment Number"
                                        name="enrollment_number"
                                        value={formData.enrollment_number}
                                        onChange={handleChange}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"><School sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>,
                                            className: 'custom-input'
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Department"
                                        name="department"
                                        value={formData.department}
                                        onChange={handleChange}
                                        InputProps={{ className: 'custom-input' }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Graduation Year"
                                        name="graduation_year"
                                        type="number"
                                        value={formData.graduation_year}
                                        onChange={handleChange}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"><CalendarMonth sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>,
                                            className: 'custom-input'
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="CGPA"
                                        name="cgpa"
                                        type="number"
                                        inputProps={{ step: 0.01, min: 0, max: 10 }}
                                        value={formData.cgpa}
                                        onChange={handleChange}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"><Grade sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>,
                                            className: 'custom-input'
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"><Phone sx={{ color: 'rgba(255,255,255,0.3)' }} /></InputAdornment>,
                                            className: 'custom-input'
                                        }}
                                    />
                                </Grid>

                                {/* Skills */}
                                <Grid item xs={12}>
                                    <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                                        Skills
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                        {formData.skills.map((skill) => (
                                            <Chip
                                                key={skill}
                                                label={skill}
                                                onDelete={() => handleRemoveSkill(skill)}
                                                sx={{
                                                    bgcolor: 'rgba(99,102,241,0.2)',
                                                    color: '#818cf8',
                                                    '& .MuiChip-deleteIcon': { color: '#818cf8' },
                                                }}
                                            />
                                        ))}
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <TextField
                                            size="small"
                                            placeholder="Add a skill..."
                                            value={skillInput}
                                            onChange={(e) => setSkillInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                                            InputProps={{ className: 'custom-input' }}
                                            sx={{ flex: 1 }}
                                        />
                                        <Button variant="outlined" onClick={handleAddSkill} sx={{ borderColor: 'rgba(99,102,241,0.5)', color: '#818cf8' }}>
                                            Add
                                        </Button>
                                    </Box>
                                </Grid>

                                <Grid item xs={12}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        disabled={saving}
                                        className="gradient-btn"
                                        sx={{ minWidth: 200 }}
                                    >
                                        {saving ? <CircularProgress size={24} color="inherit" /> : 'Save Changes'}
                                    </Button>
                                </Grid>
                            </Grid>
                        </form>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Profile;
