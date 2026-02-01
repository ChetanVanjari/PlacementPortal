import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Grid, TextField, Button, Alert, CircularProgress, FormControl, InputLabel, Select, MenuItem, Chip } from '@mui/material';
import { recruiterService } from '../../services';

const PostJob = () => {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [skillInput, setSkillInput] = useState('');
    const [formData, setFormData] = useState({
        title: '', description: '', job_type: 'full-time', location: '', package: '', ctc: '',
        eligibility_criteria: { min_cgpa: 6.0, departments: [], graduation_year: new Date().getFullYear() + 1 },
        required_skills: [], application_deadline: ''
    });

    const handleAddSkill = () => {
        if (skillInput.trim() && !formData.required_skills.includes(skillInput.trim())) {
            setFormData({ ...formData, required_skills: [...formData.required_skills, skillInput.trim()] });
            setSkillInput('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            const response = await recruiterService.createJob(formData);
            if (response.success) {
                setMessage({ type: 'success', text: 'Job posted successfully! Pending admin approval.' });
                setTimeout(() => navigate('/recruiter/jobs'), 1500);
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to post job' });
        } finally { setSaving(false); }
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #fff 0%, #6ee7b7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 4 }}>Post New Job</Typography>

            {message.text && <Alert severity={message.type} sx={{ mb: 3 }}>{message.text}</Alert>}

            <Paper sx={{ p: 4, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12}><TextField fullWidth label="Job Title" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} InputProps={{ className: 'custom-input' }} /></Grid>
                        <Grid item xs={12}><TextField fullWidth label="Description" multiline rows={4} required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} InputProps={{ className: 'custom-input' }} /></Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Job Type</InputLabel>
                                <Select value={formData.job_type} label="Job Type" onChange={(e) => setFormData({ ...formData, job_type: e.target.value })}>
                                    <MenuItem value="full-time">Full Time</MenuItem>
                                    <MenuItem value="internship">Internship</MenuItem>
                                    <MenuItem value="part-time">Part Time</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Location" required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} InputProps={{ className: 'custom-input' }} /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Package (Annual)" type="number" required value={formData.package} onChange={(e) => setFormData({ ...formData, package: e.target.value })} InputProps={{ className: 'custom-input' }} helperText="Enter in INR (e.g., 1200000 for 12 LPA)" /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Application Deadline" type="date" required value={formData.application_deadline} onChange={(e) => setFormData({ ...formData, application_deadline: e.target.value })} InputLabelProps={{ shrink: true }} InputProps={{ className: 'custom-input' }} /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Min CGPA Required" type="number" inputProps={{ step: 0.1, min: 0, max: 10 }} value={formData.eligibility_criteria.min_cgpa} onChange={(e) => setFormData({ ...formData, eligibility_criteria: { ...formData.eligibility_criteria, min_cgpa: parseFloat(e.target.value) } })} InputProps={{ className: 'custom-input' }} /></Grid>
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>Required Skills</Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                {formData.required_skills.map((skill) => <Chip key={skill} label={skill} onDelete={() => setFormData({ ...formData, required_skills: formData.required_skills.filter(s => s !== skill) })} sx={{ bgcolor: 'rgba(16,185,129,0.2)', color: '#34d399' }} />)}
                            </Box>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <TextField size="small" placeholder="Add skill..." value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())} InputProps={{ className: 'custom-input' }} sx={{ flex: 1 }} />
                                <Button variant="outlined" onClick={handleAddSkill} sx={{ borderColor: 'rgba(16,185,129,0.5)', color: '#34d399' }}>Add</Button>
                            </Box>
                        </Grid>
                        <Grid item xs={12}>
                            <Button type="submit" variant="contained" size="large" disabled={saving} sx={{ background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)', minWidth: 200, py: 1.5 }}>
                                {saving ? <CircularProgress size={24} color="inherit" /> : 'Post Job'}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Box>
    );
};

export default PostJob;
