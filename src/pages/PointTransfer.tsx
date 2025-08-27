import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Chip,
  Paper,
  Divider
} from '@mui/material';
import {
  SwapHoriz,
  Send,
  PersonAdd,
  Stars,
  CheckCircle,
  Warning
} from '@mui/icons-material';
import { useApp } from '../contexts/AppContext';
import { pointBalances, familyMembers, pointTransactions } from '../data/mockData';

const PointTransfer: React.FC = () => {
  const { currentUser } = useApp();
  const [transferAmount, setTransferAmount] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [successDialog, setSuccessDialog] = useState(false);

  const currentBalance = pointBalances.find(p => p.memberId === currentUser.id);
  const availableRecipients = familyMembers.filter(m => m.id !== currentUser.id);
  
  // 過去の譲渡履歴（送金・受取両方）
  const transferHistory = pointTransactions.filter(
    t => t.memberId === currentUser.id && (t.type === 'transfer_in' || t.type === 'transfer_out')
  );

  const handleTransfer = () => {
    setConfirmDialog(false);
    setSuccessDialog(true);
    // 実際のシステムでは、ここでAPIコールを行う
    setTransferAmount('');
    setSelectedRecipient('');
  };

  const canTransfer = () => {
    const amount = parseInt(transferAmount);
    return (
      // 最小譲渡額
      (amount > 0 &&
      amount <= (currentBalance?.totalPoints || 0) &&
      selectedRecipient !== '' && amount >= 100)
    );
  };

  const selectedRecipientInfo = familyMembers.find(m => m.id === selectedRecipient);
  const recipientBalance = pointBalances.find(p => p.memberId === selectedRecipient);

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        ポイント譲渡
      </Typography>
      <Grid container spacing={3}>
        {/* 現在のポイント残高 */}
        <Grid
          size={{
            xs: 12,
            md: 4
          }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ backgroundColor: '#FF9800', mr: 2 }}>
                  <Stars />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    現在のポイント残高
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {currentBalance?.totalPoints.toLocaleString() || 0}P
                  </Typography>
                </Box>
              </Box>
              
              {currentBalance?.expiringPoints && currentBalance.expiringPoints > 0 && (
                <Alert severity="warning" sx={{ mb: 2 }}>
                  <Typography variant="body2">
                    {currentBalance.expiryDate}までに{currentBalance.expiringPoints}Pが期限切れ
                  </Typography>
                </Alert>
              )}

              <Alert severity="info">
                <Typography variant="body2">
                  譲渡可能ポイント: {currentBalance?.totalPoints.toLocaleString() || 0}P
                </Typography>
              </Alert>
            </CardContent>
          </Card>
        </Grid>

        {/* ポイント譲渡フォーム */}
        <Grid
          size={{
            xs: 12,
            md: 8
          }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                ポイント譲渡
              </Typography>
              
              <Box component="form" sx={{ mt: 2 }}>
                <Grid container spacing={3}>
                  <Grid
                    size={{
                      xs: 12,
                      sm: 6
                    }}>
                    <FormControl fullWidth>
                      <InputLabel>譲渡先を選択</InputLabel>
                      <Select
                        value={selectedRecipient}
                        label="譲渡先を選択"
                        onChange={(e) => setSelectedRecipient(e.target.value)}
                      >
                        {availableRecipients.map((member) => (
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
                  </Grid>
                  <Grid
                    size={{
                      xs: 12,
                      sm: 6
                    }}>
                    <TextField
                      fullWidth
                      label="譲渡ポイント数"
                      type="number"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      InputProps={{
                        endAdornment: <Typography variant="body2">P</Typography>,
                      }}
                      helperText="最小100P〜最大保有ポイント"
                    />
                  </Grid>
                </Grid>

                {/* 譲渡先の情報表示 */}
                {selectedRecipientInfo && recipientBalance && (
                  <Paper sx={{ mt: 2, p: 2, backgroundColor: '#f8f9fa' }}>
                    <Typography variant="subtitle1" gutterBottom>
                      譲渡先情報
                    </Typography>
                    <Box sx={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ backgroundColor: selectedRecipientInfo.avatarColor }}>
                          {selectedRecipientInfo.name[0]}
                        </Avatar>
                        <Box>
                          <Typography variant="body1">
                            {selectedRecipientInfo.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            現在のポイント: {recipientBalance.totalPoints.toLocaleString()}P
                          </Typography>
                        </Box>
                      </Box>
                      {transferAmount && parseInt(transferAmount) > 0 && (
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="body2" color="textSecondary">
                            譲渡後
                          </Typography>
                          <Typography variant="h6" color="primary">
                            {(recipientBalance.totalPoints + parseInt(transferAmount)).toLocaleString()}P
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Paper>
                )}

                {/* エラーメッセージ */}
                {transferAmount && parseInt(transferAmount) > (currentBalance?.totalPoints || 0) && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    譲渡ポイントが保有ポイントを超えています
                  </Alert>
                )}
                
                {transferAmount && parseInt(transferAmount) > 0 && parseInt(transferAmount) < 100 && (
                  <Alert severity="warning" sx={{ mt: 2 }}>
                    最小譲渡ポイントは100Pです
                  </Alert>
                )}

                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    startIcon={<Send />}
                    onClick={() => setConfirmDialog(true)}
                    disabled={!canTransfer()}
                    fullWidth
                  >
                    ポイント譲渡
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* 譲渡履歴 */}
        <Grid size={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                譲渡履歴
              </Typography>
              
              {transferHistory.length > 0 ? (
                <List>
                  {transferHistory.map((transaction, index) => {
                    const isOutgoing = transaction.type === 'transfer_out';
                    const otherMemberId = transaction.description.includes('父') ? 'father' :
                                        transaction.description.includes('母') ? 'mother' :
                                        transaction.description.includes('娘') ? 'daughter' : 'son';
                    const otherMember = familyMembers.find(m => m.id === otherMemberId);
                    
                    return (
                      <React.Fragment key={transaction.id}>
                        <ListItem>
                          <ListItemAvatar>
                            <Avatar 
                              sx={{ 
                                backgroundColor: isOutgoing ? '#FF5722' : '#4CAF50'
                              }}
                            >
                              {isOutgoing ? <Send /> : <PersonAdd />}
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Typography variant="body1">
                                    {isOutgoing ? '送金' : '受取'}
                                  </Typography>
                                  {otherMember && (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                      <Typography variant="body2" color="textSecondary">
                                        {isOutgoing ? '→' : '←'}
                                      </Typography>
                                      <Avatar 
                                        sx={{ 
                                          width: 20, 
                                          height: 20, 
                                          backgroundColor: otherMember.avatarColor,
                                          fontSize: '10px'
                                        }}
                                      >
                                        {otherMember.name[0]}
                                      </Avatar>
                                      <Typography variant="body2">
                                        {otherMember.name}
                                      </Typography>
                                    </Box>
                                  )}
                                </Box>
                                <Typography 
                                  variant="h6" 
                                  color={isOutgoing ? 'error.main' : 'success.main'}
                                >
                                  {isOutgoing ? '' : '+'}{transaction.points.toLocaleString()}P
                                </Typography>
                              </Box>
                            }
                            secondary={
                              <Box sx={{ display: 'flex', justify: 'space-between', mt: 0.5 }}>
                                <Typography variant="body2" color="textSecondary">
                                  {transaction.date}
                                </Typography>
                                <Typography variant="body2" color="textSecondary">
                                  残高: {transaction.balanceAfter.toLocaleString()}P
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < transferHistory.length - 1 && <Divider />}
                      </React.Fragment>
                    );
                  })}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <SwapHoriz sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                  <Typography variant="body1" color="textSecondary">
                    譲渡履歴がありません
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      {/* 確認ダイアログ */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Warning color="warning" />
            ポイント譲渡の確認
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedRecipientInfo && (
            <Box>
              <Typography variant="body1" gutterBottom>
                以下の内容でポイントを譲渡しますか？
              </Typography>
              <Paper sx={{ p: 2, mt: 2, backgroundColor: '#f8f9fa' }}>
                <Box sx={{ display: 'flex', justify: 'space-between', mb: 1 }}>
                  <Typography variant="body2">譲渡元:</Typography>
                  <Typography variant="body2">{currentUser.name}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justify: 'space-between', mb: 1 }}>
                  <Typography variant="body2">譲渡先:</Typography>
                  <Typography variant="body2">{selectedRecipientInfo.name}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justify: 'space-between', mb: 1 }}>
                  <Typography variant="body2">譲渡ポイント:</Typography>
                  <Typography variant="h6" color="primary">
                    {parseInt(transferAmount).toLocaleString()}P
                  </Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justify: 'space-between' }}>
                  <Typography variant="body2">譲渡後残高:</Typography>
                  <Typography variant="body2">
                    {((currentBalance?.totalPoints || 0) - parseInt(transferAmount)).toLocaleString()}P
                  </Typography>
                </Box>
              </Paper>
              <Alert severity="info" sx={{ mt: 2 }}>
                譲渡されたポイントの取り消しはできません。
              </Alert>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>
            キャンセル
          </Button>
          <Button
            variant="contained"
            onClick={handleTransfer}
            startIcon={<Send />}
          >
            譲渡実行
          </Button>
        </DialogActions>
      </Dialog>
      {/* 成功ダイアログ */}
      <Dialog open={successDialog} onClose={() => setSuccessDialog(false)}>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckCircle color="success" />
            譲渡完了
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            ポイントの譲渡が完了しました。
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            onClick={() => setSuccessDialog(false)}
          >
            確認
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default PointTransfer;