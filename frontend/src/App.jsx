import React, { useState } from "react";
import {
  AppBar,
  Typography,
  Box,
  Container,
  TextField,
  Button,
  CircularProgress,
  Paper,
  Alert,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Card,
  CardContent,
  Grid,
  Chip,
  Fade,
  Divider,
  IconButton,
  Tooltip
} from "@mui/material";
import axios from "axios";
import ImageIcon from '@mui/icons-material/Image';
import ChatIcon from '@mui/icons-material/Chat';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ClearIcon from '@mui/icons-material/Clear';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: "#6366f1",
      light: "#818cf8",
      dark: "#4f46e5",
    },
    secondary: {
      main: "#ec4899",
      light: "#f472b6",
    },
    background: {
      default: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      paper: "#ffffff",
    },
    text: {
      primary: "#1e293b",
      secondary: "#64748b",
    }
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
          }
        }
      }
    }
  }
});

function TextAssistant() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleQuery = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setResponse("");
    try {
      const formData = new FormData();
      formData.append("prompt", prompt);
      const res = await axios.post("/query-text", formData);
      setResponse(res.data.response);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fade in timeout={500}>
      <Card 
        elevation={0}
        sx={{ 
          backgroundColor: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(6px)',
          border: '1px solid rgba(99,102,241,0.25)',
          boxShadow: '0 10px 40px rgba(99,102,241,0.15)',
          borderRadius: 4
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <ChatIcon sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
            <Typography variant="h6" color="text.primary">
              Text Assistant
            </Typography>
          </Box>
          <Divider sx={{ mb: 3 }} />
          
          <Box component="form" onSubmit={handleQuery}>
            <TextField
              placeholder="Ask me anything..."
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              sx={{ 
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'rgba(255,255,255,0.85)',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.95)',
                  }
                }
              }}
              required
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading || !prompt.trim()}
              fullWidth
              size="large"
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
              sx={{ 
                py: 1.5,
                fontSize: '1rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a67d8 0%, #6b3f8f 100%)',
                }
              }}
            >
              {loading ? 'Thinking...' : 'Send Message'}
            </Button>
          </Box>

          {response && (
            <Fade in timeout={600}>
              <Box mt={3}>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 3, 
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderLeft: '4px solid',
                    borderLeftColor: 'primary.main'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <SmartToyIcon sx={{ color: 'primary.main', mr: 1 }} />
                    <Typography variant="subtitle2" fontWeight={700} color="primary.main">
                      AI Response
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7 }}>
                    {response}
                  </Typography>
                </Paper>
              </Box>
            </Fade>
          )}

          {error && (
            <Box mt={3}>
              <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
            </Box>
          )}
        </CardContent>
      </Card>
    </Fade>
  );
}

function ImageAssistant() {
  const [prompt, setPrompt] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError("");
    setResponse("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (prompt) formData.append("prompt", prompt);
      const res = await axios.post("/query-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResponse(res.data.answer || JSON.stringify(res.data, null, 2));
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fade in timeout={500}>
      <Card 
        elevation={0}
        sx={{ 
          backgroundColor: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(6px)',
          border: '1px solid rgba(236,72,153,0.25)',
          boxShadow: '0 10px 40px rgba(236,72,153,0.12)',
          borderRadius: 4
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <ImageIcon sx={{ fontSize: 32, color: 'secondary.main', mr: 2 }} />
            <Typography variant="h6" color="text.primary">
              Vision Assistant
            </Typography>
          </Box>
          <Divider sx={{ mb: 3 }} />

          <Box component="form" onSubmit={handleUpload}>
            {preview && (
              <Fade in timeout={400}>
                <Box sx={{ position: 'relative', mb: 3 }}>
                  <Paper 
                    elevation={0}
                    sx={{ 
                      p: 2, 
                      backgroundColor: '#fff',
                      border: '2px dashed',
                      borderColor: 'secondary.light',
                      borderRadius: 3,
                      textAlign: 'center'
                    }}
                  >
                    <img 
                      src={preview} 
                      alt="Preview" 
                      style={{ 
                        maxWidth: '100%', 
                        maxHeight: '300px',
                        borderRadius: '12px',
                        objectFit: 'contain'
                      }} 
                    />
                    <Tooltip title="Remove image">
                      <IconButton
                        onClick={clearFile}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          backgroundColor: 'rgba(255,255,255,0.9)',
                          '&:hover': {
                            backgroundColor: '#fff',
                          }
                        }}
                      >
                        <ClearIcon />
                      </IconButton>
                    </Tooltip>
                    <Chip 
                      label={file.name} 
                      size="small" 
                      sx={{ mt: 2 }}
                      color="secondary"
                      variant="outlined"
                    />
                  </Paper>
                </Box>
              </Fade>
            )}

            <TextField
              placeholder="What would you like to know about this image?"
              fullWidth
              multiline
              rows={2}
              variant="outlined"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              sx={{ 
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#fff',
                  '&:hover': {
                    backgroundColor: '#fafafa',
                  }
                }
              }}
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  size="large"
                  startIcon={<AttachFileIcon />}
                  sx={{ 
                    py: 1.5,
                    borderWidth: 2,
                    '&:hover': {
                      borderWidth: 2,
                    }
                  }}
                  color="secondary"
                >
                  {file ? "Change Image" : "Upload Image"}
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </Button>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={loading || !file}
                  endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                  sx={{ 
                    py: 1.5,
                    background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)',
                    }
                  }}
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </Button>
              </Grid>
            </Grid>
          </Box>

          {response && (
            <Fade in timeout={600}>
              <Box mt={3}>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 3, 
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderLeft: '4px solid',
                    borderLeftColor: 'secondary.main'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <SmartToyIcon sx={{ color: 'secondary.main', mr: 1 }} />
                    <Typography variant="subtitle2" fontWeight={700} color="secondary.main">
                      AI Analysis
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                    {response}
                  </Typography>
                </Paper>
              </Box>
            </Fade>
          )}

          {error && (
            <Box mt={3}>
              <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
            </Box>
          )}
        </CardContent>
      </Card>
    </Fade>
  );
}

export default function App() {
  const [mode, setMode] = useState('text');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        sx={{ 
          minHeight: '100vh',
          width: '100vw',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          py: 4,
          overflowX: 'hidden'
        }}
      >
        <Container maxWidth={false} disableGutters sx={{ px: 0 }}>
          <Paper 
            elevation={24}
            sx={{ 
              borderRadius: 0,
              overflow: 'hidden',
              // Subtle tinted background that blends with the app header gradient
              background: 'linear-gradient(135deg, rgba(102,126,234,0.15) 0%, rgba(118,75,162,0.15) 100%)',
              width: '100%'
            }}
          >
            <Box 
              sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                p: { xs: 3, sm: 4 },
                textAlign: 'center'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <SmartToyIcon sx={{ fontSize: 48, color: '#fff', mr: 2 }} />
                <Typography 
                  variant="h4" 
                  sx={{ 
                    color: '#fff',
                    fontWeight: 900,
                    textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                  }}
                >
                  AI Assistant
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 3 }}>
                Powered by Groq & Llama Vision
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Chip
                  icon={<ChatIcon />}
                  label="Text Mode"
                  onClick={() => setMode('text')}
                  color={mode === 'text' ? 'primary' : 'default'}
                  sx={{ 
                    px: 2,
                    py: 2.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    backgroundColor: mode === 'text' ? '#fff' : 'rgba(255,255,255,0.2)',
                    color: mode === 'text' ? 'primary.main' : '#fff',
                    '&:hover': {
                      backgroundColor: mode === 'text' ? '#fff' : 'rgba(255,255,255,0.3)',
                    }
                  }}
                />
                <Chip
                  icon={<ImageIcon />}
                  label="Vision Mode"
                  onClick={() => setMode('image')}
                  color={mode === 'image' ? 'secondary' : 'default'}
                  sx={{ 
                    px: 2,
                    py: 2.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    backgroundColor: mode === 'image' ? '#fff' : 'rgba(255,255,255,0.2)',
                    color: mode === 'image' ? 'secondary.main' : '#fff',
                    '&:hover': {
                      backgroundColor: mode === 'image' ? '#fff' : 'rgba(255,255,255,0.3)',
                    }
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ p: { xs: 3, sm: 4 }, maxWidth: 1100, mx: 'auto' }}>
              {mode === 'text' && <TextAssistant />}
              {mode === 'image' && <ImageAssistant />}
            </Box>
          </Paper>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              Multi-Modal AI Assistant • Built with FastAPI & React
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
