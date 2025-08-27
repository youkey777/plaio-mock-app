import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Paper,
  Alert
} from '@mui/material';
import {
  Stars,
  TrendingUp,
  TrendingDown,
  SwapHoriz,
  Schedule,
  EmojiEvents,
  ShoppingCart,
  PersonAdd,
  CardGiftcard
} from '@mui/icons-material';
import { useApp } from '../contexts/AppContext';
import { pointBalances, pointTransactions, familyMembers } from '../data/mockData';

const PointManagement: React.FC = () => {
  const { currentUser, isAdmin } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState('current-month');
  const [viewingMember, setViewingMember] = useState(currentUser.id);

  // 現在のユーザーまたは選択されたメンバーの情報を取得
  const targetMember = familyMembers.find(m => m.id === viewingMember) || currentUser;
  const targetBalance = pointBalances.find(p => p.memberId === viewingMember);
  const targetTransactions = pointTransactions.filter(t => t.memberId === viewingMember);

  // 期間別フィルタリング
  const filterTransactions = (transactions: typeof pointTransactions) => {
    const now = new Date();
    const currentMonth = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    
    switch (selectedPeriod) {
      case 'current-month':
        return transactions.filter(t => t.date.startsWith(currentMonth));
      case 'last-3-months':
        // 簡易的な実装（実際は適切な日付計算が必要）
        return transactions.filter(t => t.date >= '2024-09-01');
      case 'all':
      default:
        return transactions;
    }
  };

  const filteredTransactions = filterTransactions(targetTransactions);

  // 取引タイプ別のアイコンと色
  const getTransactionInfo = (type: string) => {
    const typeMap = {
      earn: { icon: <TrendingUp />, color: '#4CAF50', label: '獲得' },
      use: { icon: <TrendingDown />, color: '#F44336', label: '利用' },
      transfer_in: { icon: <SwapHoriz />, color: '#2196F3', label: '譲渡受取' },
      transfer_out: { icon: <SwapHoriz />, color: '#FF9800', label: '譲渡送金' }
    };
    return typeMap[type as keyof typeof typeMap] || typeMap.earn;
  };

  // ポイント取得理由別のアイコン
  const getReasonIcon = (description: string) => {
    if (description.includes('特典') || description.includes('キャンペーン')) return <EmojiEvents />;
    if (description.includes('紹介')) return <PersonAdd />;
    if (description.includes('利用') || description.includes('購入')) return <ShoppingCart />;
    if (description.includes('譲渡')) return <SwapHoriz />;
    return <CardGiftcard />;
  };

  const periods = [
    { value: 'current-month', label: '今月' },
    { value: 'last-3-months', label: '過去3ヶ月' },
    { value: 'all', label: '全期間' }
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        ポイント管理
      </Typography>
      {/* ユーザー選択（管理者のみ） */}
      {isAdmin && (
        <Box sx={{ mb: 3 }}>
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>表示対象</InputLabel>
            <Select
              value={viewingMember}
              label="表示対象"
              onChange={(e) => setViewingMember(e.target.value)}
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
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      )}
      <Grid container spacing={3}>
        {/* ポイント残高カード */}
        <Grid
          size={{
            xs: 12,
            md: 4
          }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ backgroundColor: '#FF9800', mr: 2, width: 56, height: 56 }}>
                  <Stars />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {targetMember.name}のポイント残高
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {targetBalance?.totalPoints.toLocaleString() || 0}P
                  </Typography>
                </Box>
              </Box>
              
              {targetBalance?.expiringPoints && targetBalance.expiringPoints > 0 && (
                <Alert severity="warning" sx={{ mb: 2 }}>
                  <Typography variant="body2">
                    {targetBalance.expiryDate}までに{targetBalance.expiringPoints}Pが期限切れになります
                  </Typography>
                </Alert>
              )}

              <Divider sx={{ my: 2 }} />
              
              {/* ポイント統計 */}
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  今月の活動
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="success.main">
                    獲得ポイント:
                  </Typography>
                  <Typography variant="body2" color="success.main">
                    +{filteredTransactions.filter(t => t.type === 'earn' || t.type === 'transfer_in').reduce((sum, t) => sum + Math.abs(t.points), 0)}P
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="error.main">
                    利用ポイント:
                  </Typography>
                  <Typography variant="body2" color="error.main">
                    -{filteredTransactions.filter(t => t.type === 'use' || t.type === 'transfer_out').reduce((sum, t) => sum + Math.abs(t.points), 0)}P
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* ポイント履歴 */}
        <Grid
          size={{
            xs: 12,
            md: 8
          }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  ポイント履歴
                </Typography>
                <FormControl sx={{ minWidth: 150 }}>
                  <InputLabel size="small">表示期間</InputLabel>
                  <Select
                    value={selectedPeriod}
                    label="表示期間"
                    size="small"
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                  >
                    {periods.map((period) => (
                      <MenuItem key={period.value} value={period.value}>
                        {period.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              <List>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction, index) => {
                    const transactionInfo = getTransactionInfo(transaction.type);
                    const isPositive = transaction.points > 0;
                    
                    return (
                      <React.Fragment key={transaction.id}>
                        <ListItem>
                          <ListItemIcon>
                            <Avatar 
                              sx={{ 
                                backgroundColor: transactionInfo.color,
                                width: 40,
                                height: 40
                              }}
                            >
                              {getReasonIcon(transaction.description)}
                            </Avatar>
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body1">
                                  {transaction.description}
                                </Typography>
                                <Box sx={{ textAlign: 'right' }}>
                                  <Typography 
                                    variant="h6" 
                                    color={isPositive ? 'success.main' : 'error.main'}
                                  >
                                    {isPositive ? '+' : ''}{transaction.points.toLocaleString()}P
                                  </Typography>
                                  <Chip 
                                    label={transactionInfo.label}
                                    size="small"
                                    sx={{ backgroundColor: transactionInfo.color, color: 'white' }}
                                  />
                                </Box>
                              </Box>
                            }
                            secondary={
                              <Box sx={{ mt: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <Typography variant="body2" color="textSecondary">
                                    {transaction.date}
                                  </Typography>
                                  <Typography variant="body2" color="textSecondary">
                                    残高: {transaction.balanceAfter.toLocaleString()}P
                                  </Typography>
                                </Box>
                                {transaction.expiryDate && (
                                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                                    <Schedule sx={{ fontSize: 16, mr: 0.5, color: '#FF9800' }} />
                                    <Typography variant="caption" color="warning.main">
                                      期限: {transaction.expiryDate}
                                    </Typography>
                                  </Box>
                                )}
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < filteredTransactions.length - 1 && <Divider />}
                      </React.Fragment>
                    );
                  })
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Stars sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                    <Typography variant="body1" color="textSecondary">
                      選択された期間にはポイント履歴がありません
                    </Typography>
                  </Box>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* ポイント利用可能サービス */}
        <Grid size={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                ポイント利用可能サービス
              </Typography>
              <Grid container spacing={2}>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 3
                  }}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    <Avatar sx={{ backgroundColor: '#2196F3', mx: 'auto', mb: 1 }}>
                      📱
                    </Avatar>
                    <Typography variant="body1" gutterBottom>
                      SIM料金割引
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      1P = 1円で割引適用
                    </Typography>
                  </Paper>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 3
                  }}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    <Avatar sx={{ backgroundColor: '#00BCD4', mx: 'auto', mb: 1 }}>
                      💧
                    </Avatar>
                    <Typography variant="body1" gutterBottom>
                      ウォーターサーバー
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      月額料金から直接割引
                    </Typography>
                  </Paper>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 3
                  }}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    <Avatar sx={{ backgroundColor: '#4CAF50', mx: 'auto', mb: 1 }}>
                      📡
                    </Avatar>
                    <Typography variant="body1" gutterBottom>
                      WiMAX料金
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      オプション料金割引
                    </Typography>
                  </Paper>
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 3
                  }}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    <Avatar sx={{ backgroundColor: '#FF9800', mx: 'auto', mb: 1 }}>
                      🛡️
                    </Avatar>
                    <Typography variant="body1" gutterBottom>
                      保険料割引
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      月額保険料から割引
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PointManagement;