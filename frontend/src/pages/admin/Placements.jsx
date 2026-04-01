import { useState, useEffect } from 'react';
import { Box, Typography, Paper, CircularProgress, Grid, Card, CardContent, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Alert, FormControl, InputLabel, Select, MenuItem, Avatar, Checkbox, FormControlLabel } from '@mui/material';
import { EmojiEvents, Add, Business, Star } from '@mui/icons-material';
import { adminService, publicService } from '../../services';

const Placements = () => {
    const [placements, setPlacements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [formData, setFormData] = useState({ 
        student_id: '', 
        company_name: '', 
        student_name: '', 
        department: '', 
        package: '', 
        placement_year: new Date().getFullYear(), 
        is_featured: false 
    });
    const [students, setStudents] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => { loadPlacements(); loadStudents(); }, []);

    const loadPlacements = async () => {
        try {
            const response = await adminService.getPlacements();
            if (response.success) setPlacements(response.data);
        } catch (error) { console.error('Failed to load:', error); } finally { setLoading(false); }
    };

    const loadStudents = async () => {
        try {
            const response = await adminService.getPendingStudents();
            if (response.success) setStudents(response.data);
        } catch (error) { console.error('Failed to load students:', error); }
    };

    const handleCreate = async () => {
        // Validation: If no student_id, then name and department are required
        if (!formData.company_name || !formData.package) {
            setMessage({ type: 'error', text: 'Please fill all required fields' });
            return;
        }

        if (!formData.student_id && (!formData.student_name || !formData.department)) {
            setMessage({ type: 'error', text: 'Student Name and Department are required if Student ID is not provided' });
            return;
        }

        setSubmitting(true);
        try {
            const payload = {
                student_id: formData.student_id || null,
                company_name: formData.company_name,
                student_name: formData.student_name || null,
                department: formData.department || null,
                package: parseFloat(formData.package),
                placement_year: parseInt(formData.placement_year),
                is_featured: formData.is_featured
            };
            const response = await adminService.createPlacement(payload);
            if (response.success) {
                setMessage({ type: 'success', text: 'Placement added successfully!' });
                setDialogOpen(false);
                setFormData({ student_id: '', company_name: '', student_name: '', department: '', package: '', placement_year: new Date().getFullYear(), is_featured: false });
                loadPlacements();
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.userMessage || 'Failed to add placement' });
        } finally { setSubmitting(false); }
    };

    const formatPackage = (pkg) => `₹${(parseFloat(pkg) / 100000).toFixed(1)} LPA`;

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress sx={{ color: '#819A91' }} /></Box>;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D4A574 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Placement Records</Typography>
                <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)} sx={{ background: 'linear-gradient(135deg, #819A91 0%, #6B8F71 100%)', color: '#EEEFE0', '&:hover': { background: 'linear-gradient(135deg, #A7C1A8 0%, #819A91 100%)' } }}>Add Placement</Button>
            </Box>

            {message.text && <Alert severity={message.type} onClose={() => setMessage({ type: '', text: '' })} sx={{ mb: 3 }}>{message.text}</Alert>}

            {placements.length === 0 ? (
                <Box textAlign="center" py={8}><EmojiEvents sx={{ fontSize: 64, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No placement records</Typography></Box>
            ) : (
                <Grid container spacing={3}>
                    {placements.map((p) => (
                        <Grid item xs={12} sm={6} md={3} key={p.id}>
                            <Card sx={{ 
                                height: 190,
                                display: 'flex',
                                flexDirection: 'column',
                                background: p.is_featured ? 'rgba(212, 165, 116, 0.05)' : 'rgba(238, 239, 224, 0.03)', 
                                border: p.is_featured ? '1px solid rgba(212, 165, 116, 0.3)' : '1px solid rgba(167, 193, 168, 0.15)', 
                                borderRadius: 3, 
                                transition: 'all 0.3s', 
                                position: 'relative',
                                overflow: 'hidden',
                                '&:hover': { transform: 'translateY(-4px)', borderColor: p.is_featured ? '#D4A574' : 'rgba(129, 154, 145, 0.4)' } 
                            }}>
                                <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', '&:last-child': { pb: 2 } }}>
                                    {p.is_featured && <Star sx={{ position: 'absolute', top: 10, right: 10, color: '#D4A574', fontSize: 16 }} />}
                                    
                                    {/* Header row: avatar + name/dept */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                                        <Avatar sx={{ bgcolor: p.is_featured ? '#D4A574' : '#819A91', color: '#EEEFE0', width: 40, height: 40, fontSize: 16, flexShrink: 0 }}>
                                            {(p.student_name || p.student?.full_name || 'S').charAt(0)}
                                        </Avatar>
                                        <Box sx={{ overflow: 'hidden', flex: 1, pr: p.is_featured ? 2 : 0 }}>
                                            <Typography 
                                                variant="body2" 
                                                fontWeight="600" 
                                                sx={{ color: '#EEEFE0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                                            >
                                                {p.student_name || p.student?.full_name || 'Alumnus'}
                                            </Typography>
                                            <Typography 
                                                variant="caption" 
                                                sx={{ color: 'rgba(238, 239, 224, 0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}
                                            >
                                                {p.department || p.student?.department || 'N/A'}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Company + Package row */}
                                    <Box sx={{ mt: 'auto', p: 1.5, borderRadius: 2, background: 'rgba(129, 154, 145, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box sx={{ overflow: 'hidden', flex: 1 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <Business sx={{ fontSize: 13, color: '#A7C1A8', flexShrink: 0 }} />
                                                <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>Company</Typography>
                                            </Box>
                                            <Typography 
                                                variant="caption" 
                                                fontWeight="600" 
                                                sx={{ color: '#EEEFE0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}
                                            >
                                                {p.company_name}
                                            </Typography>
                                        </Box>
                                        <Box textAlign="right" sx={{ flexShrink: 0, ml: 1 }}>
                                            <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.5)', display: 'block' }}>Package</Typography>
                                            <Typography variant="caption" fontWeight="700" sx={{ color: '#6B8F71' }}>{formatPackage(p.package || 0)}</Typography>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { background: '#2D3A36', borderRadius: 3, border: '1px solid rgba(167, 193, 168, 0.15)' } }}>
                <DialogTitle sx={{ color: '#EEEFE0' }}>Add New Placement</DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                        <TextField
                            label="Student ID or Enrollment Number (optional)"
                            value={formData.student_id}
                            onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
                            placeholder="e.g., AB1234 or Valid UUID"
                            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.3)' }, '&:hover fieldset': { borderColor: '#819A91' } }, '& .MuiInputLabel-root': { color: 'rgba(238, 239, 224, 0.6)' }, '& .MuiInputBase-input': { color: '#EEEFE0' } }}
                        />
                        <TextField
                            label="Student Name"
                            required={!formData.student_id}
                            value={formData.student_name}
                            onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
                            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.3)' }, '&:hover fieldset': { borderColor: '#819A91' } }, '& .MuiInputLabel-root': { color: 'rgba(238, 239, 224, 0.6)' }, '& .MuiInputBase-input': { color: '#EEEFE0' } }}
                        />
                        <TextField
                            label="Department"
                            required={!formData.student_id}
                            value={formData.department}
                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.3)' }, '&:hover fieldset': { borderColor: '#819A91' } }, '& .MuiInputLabel-root': { color: 'rgba(238, 239, 224, 0.6)' }, '& .MuiInputBase-input': { color: '#EEEFE0' } }}
                        />
                        <TextField
                            label="Company Name"
                            required
                            value={formData.company_name}
                            onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.3)' }, '&:hover fieldset': { borderColor: '#819A91' } }, '& .MuiInputLabel-root': { color: 'rgba(238, 239, 224, 0.6)' }, '& .MuiInputBase-input': { color: '#EEEFE0' } }}
                        />
                        <TextField
                            label="Package (Annual in ₹)"
                            type="number"
                            required
                            value={formData.package}
                            onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                            helperText="e.g., 2500000 for 25 LPA"
                            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.3)' }, '&:hover fieldset': { borderColor: '#819A91' } }, '& .MuiInputLabel-root': { color: 'rgba(238, 239, 224, 0.6)' }, '& .MuiInputBase-input': { color: '#EEEFE0' }, '& .MuiFormHelperText-root': { color: 'rgba(238, 239, 224, 0.4)' } }}
                        />
                        <TextField
                            label="Placement Year"
                            type="number"
                            value={formData.placement_year}
                            onChange={(e) => setFormData({ ...formData, placement_year: parseInt(e.target.value) })}
                            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.3)' }, '&:hover fieldset': { borderColor: '#819A91' } }, '& .MuiInputLabel-root': { color: 'rgba(238, 239, 224, 0.6)' }, '& .MuiInputBase-input': { color: '#EEEFE0' } }}
                        />
                        <FormControlLabel
                            control={<Checkbox checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} sx={{ color: '#819A91', '&.Mui-checked': { color: '#A7C1A8' } }} />}
                            label="Featured Placement"
                            sx={{ '& .MuiFormControlLabel-label': { color: 'rgba(238, 239, 224, 0.7)' } }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setDialogOpen(false)} sx={{ color: 'rgba(238, 239, 224, 0.7)' }}>Cancel</Button>
                    <Button onClick={handleCreate} disabled={submitting} sx={{ background: 'linear-gradient(135deg, #819A91 0%, #6B8F71 100%)', color: '#EEEFE0', '&:hover': { background: 'linear-gradient(135deg, #A7C1A8 0%, #819A91 100%)' } }}>
                        {submitting ? 'Adding...' : 'Add Placement'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Placements;
