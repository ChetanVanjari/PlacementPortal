import { useState, useEffect, useMemo } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    TextField,
    Button,
    Chip,
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    InputAdornment,
    CircularProgress,
    Alert,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from '@mui/material';
import {
    Search,
    LocationOn,
    AttachMoney,
    CheckCircle,
    Cancel,
    Work,
    FilterList,
    Clear
} from '@mui/icons-material';
import { studentService } from '../../services';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [filters, setFilters] = useState({
        search: '',
        job_type: '',
        location: ''
    });

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            const response = await studentService.getJobs();
            if (response.success) setJobs(response.data);
        } catch (error) {
            console.error('Failed to load jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    // Get unique locations for filter dropdown
    const uniqueLocations = useMemo(() => {
        const locations = [...new Set(jobs.map(job => job.location).filter(Boolean))];
        return locations.sort();
    }, [jobs]);

    // Filter jobs client-side for instant search
    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
            // Search filter - searches title, company, skills
            const searchMatch = !filters.search ||
                job.title?.toLowerCase().includes(filters.search.toLowerCase()) ||
                job.recruiter?.company_name?.toLowerCase().includes(filters.search.toLowerCase()) ||
                job.required_skills?.some(skill =>
                    skill.toLowerCase().includes(filters.search.toLowerCase())
                );

            // Job type filter
            const typeMatch = !filters.job_type || job.job_type === filters.job_type;

            // Location filter
            const locationMatch = !filters.location || job.location === filters.location;

            return searchMatch && typeMatch && locationMatch;
        });
    }, [jobs, filters]);

    const handleApply = async () => {
        if (!selectedJob) return;
        setApplying(true);
        try {
            const response = await studentService.applyForJob(selectedJob.id);
            if (response.success) {
                setMessage({ type: 'success', text: 'Application submitted successfully!' });
                setSelectedJob(null);
                loadJobs();
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to apply' });
        } finally {
            setApplying(false);
        }
    };

    const clearFilters = () => {
        setFilters({ search: '', job_type: '', location: '' });
    };

    const formatPackage = (pkg) => `₹${(parseFloat(pkg) / 100000).toFixed(1)} LPA`;

    const hasActiveFilters = filters.search || filters.job_type || filters.location;

    return (
        <Box sx={{ maxWidth: 1400, mx: 'auto' }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    fontWeight="700"
                    sx={{
                        background: 'linear-gradient(135deg, #EEEFE0 0%, #A7C1A8 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 1
                    }}
                >
                    Browse Jobs
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>
                    Find your perfect opportunity from {jobs.length} available positions
                </Typography>
            </Box>

            {message.text && (
                <Alert
                    severity={message.type}
                    onClose={() => setMessage({ type: '', text: '' })}
                    sx={{
                        mb: 3,
                        borderRadius: 2,
                        background: message.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                        border: `1px solid ${message.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`
                    }}
                >
                    {message.text}
                </Alert>
            )}

            {/* Search & Filters */}
            <Paper
                sx={{
                    p: 3,
                    mb: 4,
                    background: 'rgba(238, 239, 224, 0.03)',
                    border: '1px solid rgba(167, 193, 168, 0.15)',
                    borderRadius: 3
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <FilterList sx={{ color: 'rgba(238, 239, 224, 0.5)' }} />
                    <Typography variant="subtitle2" sx={{ color: 'rgba(238, 239, 224, 0.7)' }}>
                        Search & Filter
                    </Typography>
                    {hasActiveFilters && (
                        <Chip
                            size="small"
                            label="Clear All"
                            onClick={clearFilters}
                            onDelete={clearFilters}
                            deleteIcon={<Clear />}
                            sx={{
                                ml: 'auto',
                                bgcolor: 'rgba(167, 193, 168, 0.2)',
                                color: '#A7C1A8',
                                '& .MuiChip-deleteIcon': { color: '#A7C1A8' }
                            }}
                        />
                    )}
                </Box>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                    {/* Search Field */}
                    <TextField
                        size="small"
                        placeholder="Search by job title, company, or skills..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search sx={{ color: 'rgba(238, 239, 224, 0.4)', fontSize: 18 }} />
                                </InputAdornment>
                            ),
                            sx: { color: '#EEEFE0' }
                        }}
                        sx={{
                            flex: '1 1 260px',
                            minWidth: 220,
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                bgcolor: 'rgba(238, 239, 224, 0.05)',
                                '& fieldset': { borderColor: 'rgba(167, 193, 168, 0.2)' },
                                '&:hover fieldset': { borderColor: 'rgba(167, 193, 168, 0.4)' },
                                '&.Mui-focused fieldset': { borderColor: '#819A91' },
                            },
                            '& .MuiInputBase-input': { color: '#EEEFE0' },
                            '& .MuiInputBase-input::placeholder': { color: 'rgba(238, 239, 224, 0.4)', opacity: 1 }
                        }}
                    />

                    {/* Job Type Dropdown */}
                    <FormControl 
                        size="small"
                        sx={{ flex: '0 0 160px', minWidth: 160 }}
                    >
                        <InputLabel
                            id="job-type-label"
                            sx={{
                                color: 'rgba(238, 239, 224, 0.5)',
                                '&.Mui-focused': { color: '#819A91' },
                                '&.MuiInputLabel-shrink': { color: '#A7C1A8' }
                            }}
                        >
                            Job Type
                        </InputLabel>
                        <Select
                            labelId="job-type-label"
                            value={filters.job_type}
                            label="Job Type"
                            onChange={(e) => setFilters({ ...filters, job_type: e.target.value })}
                            sx={{
                                width: '100%',
                                borderRadius: 2,
                                bgcolor: 'rgba(238, 239, 224, 0.05)',
                                color: '#EEEFE0',
                                '& .MuiSelect-select': { color: '#EEEFE0' },
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(167, 193, 168, 0.2)' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(167, 193, 168, 0.4)' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#819A91' },
                                '& .MuiSvgIcon-root': { color: 'rgba(238, 239, 224, 0.6)' }
                            }}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        bgcolor: '#1E2D27',
                                        border: '1px solid rgba(167, 193, 168, 0.2)',
                                        borderRadius: 2,
                                        mt: 0.5,
                                        '& .MuiMenuItem-root': {
                                            color: '#EEEFE0',
                                            '&:hover': { bgcolor: 'rgba(129, 154, 145, 0.15)' },
                                            '&.Mui-selected': { bgcolor: 'rgba(129, 154, 145, 0.25)', color: '#A7C1A8' }
                                        }
                                    }
                                }
                            }}
                        >
                            <MenuItem value="">All Types</MenuItem>
                            <MenuItem value="full-time">Full Time</MenuItem>
                            <MenuItem value="internship">Internship</MenuItem>
                            <MenuItem value="part-time">Part Time</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Location Dropdown */}
                    <FormControl 
                        size="small"
                        sx={{ flex: '0 0 160px', minWidth: 160 }}
                    >
                        <InputLabel
                            id="location-label"
                            sx={{
                                color: 'rgba(238, 239, 224, 0.5)',
                                '&.Mui-focused': { color: '#819A91' },
                                '&.MuiInputLabel-shrink': { color: '#A7C1A8' }
                            }}
                        >
                            Location
                        </InputLabel>
                        <Select
                            labelId="location-label"
                            value={filters.location}
                            label="Location"
                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                            sx={{
                                width: '100%',
                                borderRadius: 2,
                                bgcolor: 'rgba(238, 239, 224, 0.05)',
                                color: '#EEEFE0',
                                '& .MuiSelect-select': { color: '#EEEFE0' },
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(167, 193, 168, 0.2)' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(167, 193, 168, 0.4)' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#819A91' },
                                '& .MuiSvgIcon-root': { color: 'rgba(238, 239, 224, 0.6)' }
                            }}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        bgcolor: '#1E2D27',
                                        border: '1px solid rgba(167, 193, 168, 0.2)',
                                        borderRadius: 2,
                                        mt: 0.5,
                                        maxHeight: 240,
                                        '& .MuiMenuItem-root': {
                                            color: '#EEEFE0',
                                            '&:hover': { bgcolor: 'rgba(129, 154, 145, 0.15)' },
                                            '&.Mui-selected': { bgcolor: 'rgba(129, 154, 145, 0.25)', color: '#A7C1A8' }
                                        }
                                    }
                                }
                            }}
                        >
                            <MenuItem value="">All Locations</MenuItem>
                            {uniqueLocations.map(loc => (
                                <MenuItem key={loc} value={loc}>{loc}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                    <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>
                        Showing {filteredJobs.length} of {jobs.length} jobs
                    </Typography>
                </Box>
            </Paper>

            {/* Jobs Grid - 3 Columns */}
            {loading ? (
                <Box display="flex" justifyContent="center" py={8}>
                    <CircularProgress sx={{ color: '#A7C1A8' }} />
                </Box>
            ) : filteredJobs.length === 0 ? (
                <Box textAlign="center" py={8}>
                    <Work sx={{ fontSize: 80, color: 'rgba(238, 239, 224, 0.15)', mb: 2 }} />
                    <Typography variant="h6" sx={{ color: 'rgba(238, 239, 224, 0.5)', mb: 1 }}>
                        No jobs found
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.4)' }}>
                        {hasActiveFilters ? 'Try adjusting your filters' : 'Check back later for new opportunities'}
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {filteredJobs.map((job) => (
                        <Grid item xs={12} sm={6} md={4} key={job.id}>
                            <Card
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    background: 'rgba(238, 239, 224, 0.03)',
                                    border: '1px solid rgba(167, 193, 168, 0.15)',
                                    borderRadius: 3,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        borderColor: 'rgba(167, 193, 168, 0.4)',
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
                                    }
                                }}
                                onClick={() => setSelectedJob(job)}
                            >
                                <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    {/* Header */}
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2, gap: 1 }}>
                                        <Box sx={{ overflow: 'hidden', flex: 1 }}>
                                            <Typography
                                                variant="h6"
                                                fontWeight="600"
                                                sx={{
                                                    color: '#EEEFE0',
                                                    fontSize: '1rem',
                                                    lineHeight: 1.3,
                                                    mb: 0.5
                                                }}
                                            >
                                                {job.title}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: 'rgba(238, 239, 224, 0.5)',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis'
                                                }}
                                            >
                                                {job.recruiter?.company_name}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            icon={job.eligibility?.eligible ? <CheckCircle /> : <Cancel />}
                                            label={job.eligibility?.eligible ? 'Eligible' : 'Not Eligible'}
                                            size="small"
                                            sx={{
                                                flexShrink: 0,
                                                bgcolor: job.eligibility?.eligible ? 'rgba(107, 143, 113, 0.2)' : 'rgba(193, 123, 123, 0.2)',
                                                color: job.eligibility?.eligible ? '#6B8F71' : '#C17B7B',
                                                '& .MuiChip-icon': {
                                                    color: job.eligibility?.eligible ? '#6B8F71' : '#C17B7B'
                                                }
                                            }}
                                        />
                                    </Box>

                                    {/* Location & Package */}
                                    <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <LocationOn sx={{ fontSize: 16, color: 'rgba(238, 239, 224, 0.5)' }} />
                                            <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.7)' }}>
                                                {job.location}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <AttachMoney sx={{ fontSize: 16, color: '#6B8F71' }} />
                                            <Typography variant="body2" sx={{ color: '#6B8F71', fontWeight: 600 }}>
                                                {formatPackage(job.package)}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Skills */}
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 'auto' }}>
                                        {job.required_skills?.slice(0, 3).map((skill) => (
                                            <Chip
                                                key={skill}
                                                label={skill}
                                                size="small"
                                                sx={{
                                                    bgcolor: 'rgba(167, 193, 168, 0.1)',
                                                    color: '#A7C1A8',
                                                    fontSize: 11,
                                                    height: 24
                                                }}
                                            />
                                        ))}
                                        {job.required_skills?.length > 3 && (
                                            <Chip
                                                label={`+${job.required_skills.length - 3}`}
                                                size="small"
                                                sx={{
                                                    bgcolor: 'rgba(167, 193, 168, 0.05)',
                                                    color: 'rgba(238, 239, 224, 0.5)',
                                                    fontSize: 11,
                                                    height: 24
                                                }}
                                            />
                                        )}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Job Detail Dialog */}
            <Dialog
                open={!!selectedJob}
                onClose={() => setSelectedJob(null)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        background: 'linear-gradient(145deg, #1a2634 0%, #0f1720 100%)',
                        border: '1px solid rgba(167, 193, 168, 0.2)',
                        borderRadius: 3
                    }
                }}
            >
                {selectedJob && (
                    <>
                        <DialogTitle sx={{ pb: 1 }}>
                            <Typography variant="h5" fontWeight="700" sx={{ color: '#EEEFE0' }}>
                                {selectedJob.title}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)', mt: 0.5 }}>
                                {selectedJob.recruiter?.company_name} • {selectedJob.location}
                            </Typography>
                        </DialogTitle>
                        <DialogContent>
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="subtitle2" sx={{ color: '#A7C1A8', mb: 1 }}>
                                    Package
                                </Typography>
                                <Typography variant="h6" sx={{ color: '#6B8F71' }}>
                                    {formatPackage(selectedJob.package)}
                                </Typography>
                            </Box>
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="subtitle2" sx={{ color: '#A7C1A8', mb: 1 }}>
                                    Description
                                </Typography>
                                <Typography sx={{ color: 'rgba(238, 239, 224, 0.7)', lineHeight: 1.7 }}>
                                    {selectedJob.description}
                                </Typography>
                            </Box>
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="subtitle2" sx={{ color: '#A7C1A8', mb: 1 }}>
                                    Required Skills
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                    {selectedJob.required_skills?.map((skill) => (
                                        <Chip
                                            key={skill}
                                            label={skill}
                                            sx={{
                                                bgcolor: 'rgba(167, 193, 168, 0.15)',
                                                color: '#A7C1A8'
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Box>
                            {!selectedJob.eligibility?.eligible && (
                                <Alert severity="warning" sx={{ mb: 2 }}>
                                    Not eligible: {selectedJob.eligibility?.reasons?.join(', ')}
                                </Alert>
                            )}
                            {selectedJob.has_applied && (
                                <Alert severity="info">
                                    Already applied - Status: <strong>{selectedJob.application_status}</strong>
                                </Alert>
                            )}
                        </DialogContent>
                        <DialogActions sx={{ p: 3, pt: 0 }}>
                            <Button
                                onClick={() => setSelectedJob(null)}
                                sx={{ color: 'rgba(238, 239, 224, 0.7)' }}
                            >
                                Close
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleApply}
                                disabled={!selectedJob.eligibility?.eligible || selectedJob.has_applied || applying}
                                sx={{
                                    background: 'linear-gradient(135deg, #6B8F71, #819A91)',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #5a7d60, #708882)'
                                    },
                                    '&:disabled': {
                                        background: 'rgba(167, 193, 168, 0.2)',
                                        color: 'rgba(238, 239, 224, 0.3)'
                                    }
                                }}
                            >
                                {applying ? <CircularProgress size={20} color="inherit" /> : 'Apply Now'}
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </Box>
    );
};

export default Jobs;
