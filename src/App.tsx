import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, IconButton } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { AppProvider } from './contexts/AppContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import StatementList from './pages/StatementList';
import StatementDetail from './pages/StatementDetail';
import FamilyStatements from './pages/FamilyStatements';
import PointManagement from './pages/PointManagement';
import PointTransfer from './pages/PointTransfer';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

const drawerWidth = 240;

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  try {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppProvider>
          <Router>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Header />
              <Box sx={{ display: 'flex', flexGrow: 1 }}>
                <Box
                  component="nav"
                  sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
                >
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{ 
                      mr: 2, 
                      display: { sm: 'none' },
                      position: 'fixed',
                      top: 70,
                      left: 10,
                      zIndex: 1200,
                      backgroundColor: 'primary.main',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'primary.dark',
                      },
                    }}
                  >
                    <MenuIcon />
                  </IconButton>
                  <Sidebar 
                    mobileOpen={mobileOpen} 
                    handleDrawerToggle={handleDrawerToggle} 
                  />
                </Box>
                <Box
                  component="main"
                  sx={{
                    flexGrow: 1,
                    p: 0,
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    backgroundColor: '#f5f5f5',
                  }}
                >
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/statements" element={<StatementList />} />
                    <Route path="/statements/:id" element={<StatementDetail />} />
                    <Route path="/family-statements" element={<FamilyStatements />} />
                    <Route path="/points" element={<PointManagement />} />
                    <Route path="/point-transfer" element={<PointTransfer />} />
                  </Routes>
                </Box>
              </Box>
            </Box>
          </Router>
        </AppProvider>
      </ThemeProvider>
    );
  } catch (error) {
    console.error('App Error:', error);
    return (
      <div style={{ padding: '20px', backgroundColor: '#ffebee' }}>
        <h1>アプリケーションエラー</h1>
        <p>エラーが発生しました: {error instanceof Error ? error.message : 'Unknown error'}</p>
        <p>ブラウザの開発者ツールでより詳しい情報を確認できます。</p>
      </div>
    );
  }
}

export default App;
