import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Box,
  Avatar,
  Chip
} from '@mui/material';
import { useApp } from '../../contexts/AppContext';
import { familyMembers } from '../../data/mockData';

const Header: React.FC = () => {
  const { currentUser, setCurrentUser, isAdmin } = useApp();

  const handleUserChange = (event: any) => {
    const selectedMember = familyMembers.find(member => member.id === event.target.value);
    if (selectedMember) {
      setCurrentUser(selectedMember);
    }
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          PLAIO 明細・ポイント管理システム
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {isAdmin && (
            <Chip
              label="管理者"
              size="small"
              color="secondary"
              variant="filled"
            />
          )}
          
          <FormControl size="small">
            <Select
              value={currentUser.id}
              onChange={handleUserChange}
              sx={{ 
                color: 'white',
                '& .MuiOutlinedInput-notchedOutline': { border: '1px solid white' },
                '& .MuiSvgIcon-root': { color: 'white' }
              }}
              renderValue={(value) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Avatar 
                    sx={{ 
                      width: 24, 
                      height: 24, 
                      backgroundColor: currentUser.avatarColor,
                      fontSize: '12px'
                    }}
                  >
                    {currentUser.name[0]}
                  </Avatar>
                  {currentUser.name}
                </Box>
              )}
            >
              {familyMembers.map((member) => (
                <MenuItem key={member.id} value={member.id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar 
                      sx={{ 
                        width: 24, 
                        height: 24, 
                        backgroundColor: member.avatarColor,
                        fontSize: '12px'
                      }}
                    >
                      {member.name[0]}
                    </Avatar>
                    {member.name}
                    {member.role === 'admin' && (
                      <Chip label="管理者" size="small" variant="outlined" />
                    )}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;