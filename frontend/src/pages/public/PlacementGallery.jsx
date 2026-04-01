import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Container, Grid, Card, CardContent, Avatar, Chip, Button, FormControl, InputLabel, Select, MenuItem, CircularProgress, AppBar, Toolbar } from '@mui/material';
import { EmojiEvents, School, Business, TrendingUp, Star } from '@mui/icons-material';
import { publicService } from '../../services';
import '../../index.css';

const PlacementGallery = () => {
    const [placements, setPlacements] = useState([]);
    const [years, setYears] = useState([]);
    const [selectedYear, setSelectedYear] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadData(); }, []);
    useEffect(() => { loadPlacements(); }, [selectedYear]);

    const loadData = async () => {
        try {
            const yearsRes = await publicService.getPlacementYears();
            if (yearsRes.success) setYears(yearsRes.data);
        } catch (error) { console.error('Failed to load years:', error); }
    };

    const loadPlacements = async () => {
        setLoading(true);
        try {
            const params = selectedYear ? { year: selectedYear } : {};
            const response = await publicService.getPlacementGallery(params);
            if (response.success) setPlacements(response.data);
        } catch (error) { console.error('Failed to load placements:', error); } finally { setLoading(false); }
    };

    const formatPackage = (pkg) => `₹${(parseFloat(pkg) / 100000).toFixed(1)} LPA`;

    const featured = placements.filter(p => p.is_featured).slice(0, 4); // Show up to 4 to match row size
    const regular = placements.filter(p => !p.is_featured || !featured.find(f => f.id === p.id));

    const particles = Array.from({ length: 15 }, (_, i) => (
        <div key={i} className="particle" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 20}s`, animationDuration: `${15 + Math.random() * 10}s` }} />
    ));

    // Reusable Placement Card Component - Fixed height for uniform grid
    const PlacementCard = ({ placement, isFeaturedCard }) => (
        <Card sx={{
            width: '100%',
            height: 300,
            display: 'flex',
            flexDirection: 'column',
            background: isFeaturedCard
                ? 'linear-gradient(135deg, rgba(212, 165, 116, 0.15) 0%, rgba(201, 147, 106, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(129, 154, 145, 0.1) 0%, rgba(167, 193, 168, 0.05) 100%)',
            border: isFeaturedCard
                ? '1px solid rgba(212, 165, 116, 0.35)'
                : '1px solid rgba(167, 193, 168, 0.2)',
            borderRadius: 3,
            transition: 'all 0.3s ease',
            overflow: 'hidden',
            '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: isFeaturedCard
                    ? '0 16px 40px rgba(212, 165, 116, 0.25)'
                    : '0 16px 40px rgba(129, 154, 145, 0.2)',
                borderColor: isFeaturedCard ? 'rgba(212, 165, 116, 0.6)' : 'rgba(129, 154, 145, 0.5)'
            }
        }}>
            <CardContent sx={{ 
                p: 2.5, 
                textAlign: 'center', 
                display: 'flex', 
                flexDirection: 'column', 
                height: '100%',
                boxSizing: 'border-box',
                '&:last-child': { pb: 2.5 }
            }}>
                {/* Star icon for featured */}
                <Box sx={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                    {isFeaturedCard && <Star sx={{ color: '#D4A574', fontSize: 20 }} />}
                </Box>

                {/* Avatar - fixed size */}
                <Avatar
                    src={placement.student_photo_url || placement.student?.photo_url}
                    sx={{
                        width: 56,
                        height: 56,
                        mx: 'auto',
                        mb: 1,
                        bgcolor: isFeaturedCard ? '#D4A574' : '#819A91',
                        fontSize: 22,
                        fontWeight: 700,
                        border: isFeaturedCard ? '3px solid rgba(212, 165, 116, 0.5)' : '2px solid rgba(129, 154, 145, 0.3)',
                        color: '#EEEFE0',
                        flexShrink: 0
                    }}
                >
                    {!placement.student_photo_url && !placement.student?.photo_url && (placement.student_name || placement.student?.full_name || 'S').charAt(0)}
                </Avatar>

                {/* Name - fixed height, no wrap */}
                <Typography 
                    variant="subtitle2" 
                    fontWeight="700" 
                    sx={{ 
                        color: '#EEEFE0', 
                        mb: 0.5,
                        height: 20,
                        lineHeight: '20px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        px: 1
                    }}
                >
                    {placement.student_name || placement.student?.full_name || 'Alumnus'}
                </Typography>

                {/* Department - fixed height */}
                <Typography 
                    variant="caption" 
                    sx={{ 
                        color: 'rgba(238, 239, 224, 0.5)', 
                        mb: 1.5,
                        height: 18,
                        lineHeight: '18px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        display: 'block',
                        px: 1
                    }}
                >
                    {placement.department || placement.student?.department || 'Department N/A'}
                </Typography>

                {/* Company & Package box - grows to fill remaining space */}
                <Box sx={{ 
                    mt: 'auto', 
                    p: 1.5, 
                    borderRadius: 2, 
                    background: 'rgba(0,0,0,0.2)',
                    flexShrink: 0
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
                        <Business sx={{ fontSize: 14, color: '#A7C1A8' }} />
                        <Typography 
                            variant="caption" 
                            fontWeight="600" 
                            sx={{ 
                                color: '#D1D8BE',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                maxWidth: '90%'
                            }}
                        >
                            {placement.company_name}
                        </Typography>
                    </Box>
                    <Typography variant="subtitle1" fontWeight="800" sx={{ color: '#6B8F71', lineHeight: 1.2 }}>
                        {formatPackage(placement.package)}
                    </Typography>
                </Box>

                {/* Year chip */}
                <Chip
                    label={placement.placement_year}
                    size="small"
                    sx={{
                        mt: 1,
                        bgcolor: isFeaturedCard ? 'rgba(212, 165, 116, 0.2)' : 'rgba(129, 154, 145, 0.2)',
                        color: isFeaturedCard ? '#D4A574' : '#819A91',
                        fontSize: '0.7rem',
                        height: 22,
                        flexShrink: 0
                    }}
                />
            </CardContent>
        </Card>
    );

    return (
        <Box className="auth-background" sx={{ minHeight: '100vh' }}>
            <div className="particles">{particles}</div>

            {/* Navigation - Sage Theme */}
            <AppBar position="fixed" sx={{ background: 'rgba(26, 36, 32, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(167, 193, 168, 0.15)', boxShadow: 'none' }}>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ width: 40, height: 40, borderRadius: '12px', background: 'linear-gradient(135deg, #819A91 0%, #A7C1A8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <School sx={{ color: '#EEEFE0', fontSize: 20 }} />
                        </Box>
                        <Typography variant="h6" fontWeight="700" sx={{ color: '#EEEFE0' }}>Placement Portal</Typography>
                    </Box>
                    <Button component={Link} to="/login" variant="outlined" sx={{ borderColor: 'rgba(129, 154, 145, 0.5)', color: '#A7C1A8', '&:hover': { borderColor: '#819A91', background: 'rgba(129, 154, 145, 0.15)' } }}>Login</Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ pt: 12, pb: 6, position: 'relative', zIndex: 1 }}>
                {/* Hero Section */}
                <Box textAlign="center" sx={{ mb: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <Box sx={{ width: 80, height: 80, borderRadius: '24px', background: 'linear-gradient(135deg, #D4A574 0%, #C9936A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 40px rgba(212, 165, 116, 0.4)', animation: 'pulse 2s ease-in-out infinite' }}>
                            <EmojiEvents sx={{ fontSize: 40, color: '#EEEFE0' }} />
                        </Box>
                    </Box>
                    <Typography variant="h3" fontWeight="800" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D1D8BE 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 2 }}>
                        Placement Gallery 🎉
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'rgba(238, 239, 224, 0.6)', maxWidth: 600, mx: 'auto' }}>
                        Celebrating our students' success stories and career achievements
                    </Typography>
                </Box>

                {/* Filter */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                    <FormControl sx={{ minWidth: 240 }}>
                        <InputLabel id="year-filter-label" shrink sx={{ color: 'rgba(238, 239, 224, 0.6)', '&.Mui-focused': { color: '#819A91' } }}>Filter by Year</InputLabel>
                        <Select
                            labelId="year-filter-label"
                            value={selectedYear}
                            label="Filter by Year"
                            onChange={(e) => setSelectedYear(e.target.value)}
                            displayEmpty
                            sx={{
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(167, 193, 168, 0.3)' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(129, 154, 145, 0.5)' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#819A91' },
                                color: '#EEEFE0'
                            }}
                        >
                            <MenuItem value=""><em>- All Years -</em></MenuItem>
                            {years.map(year => <MenuItem key={year} value={year}>{year}</MenuItem>)}
                        </Select>
                    </FormControl>
                </Box>

                {loading ? (
                    <Box display="flex" justifyContent="center" py={8}><CircularProgress sx={{ color: '#819A91' }} /></Box>
                ) : placements.length === 0 ? (
                    <Box textAlign="center" py={8}>
                        <EmojiEvents sx={{ fontSize: 80, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} />
                        <Typography variant="h6" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No placements found</Typography>
                    </Box>
                ) : (
                    <>
                        {/* Featured Section */}
                        {featured.length > 0 && (
                            <Box sx={{ mb: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                    <Star sx={{ color: '#D4A574' }} />
                                    <Typography variant="h5" fontWeight="700" sx={{ color: '#EEEFE0' }}>Featured Placements</Typography>
                                </Box>
                                <Grid container spacing={3} alignItems="stretch">
                                    {featured.map((p) => (
                                        <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                                            <PlacementCard placement={p} isFeaturedCard={true} />
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        )}

                        {/* All Placements */}
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                <TrendingUp sx={{ color: '#6B8F71' }} />
                                <Typography variant="h5" fontWeight="700" sx={{ color: '#EEEFE0' }}>
                                    {selectedYear ? `Placements for ${selectedYear}` : 'All Placements'} ({placements.length})
                                </Typography>
                            </Box>
                            <Grid container spacing={3} alignItems="stretch">
                                {(selectedYear ? placements : regular).map((p) => (
                                    <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                                        <PlacementCard placement={p} isFeaturedCard={p.is_featured} />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </>
                )}

                {/* Stats Footer */}
                <Box sx={{ mt: 8, p: 4, borderRadius: 4, background: 'linear-gradient(135deg, rgba(129, 154, 145, 0.1) 0%, rgba(167, 193, 168, 0.05) 100%)', border: '1px solid rgba(129, 154, 145, 0.2)', textAlign: 'center' }}>
                    <Grid container spacing={4}>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="h3" fontWeight="800" sx={{ color: '#819A91' }}>{placements.length}</Typography>
                            <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Total Placements</Typography>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="h3" fontWeight="800" sx={{ color: '#6B8F71' }}>{placements.length > 0 ? formatPackage(Math.max(...placements.map(p => p.package))) : '₹0'}</Typography>
                            <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Highest Package</Typography>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="h3" fontWeight="800" sx={{ color: '#D4A574' }}>{new Set(placements.map(p => p.company_name)).size}</Typography>
                            <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Companies Visited</Typography>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};

export default PlacementGallery;
