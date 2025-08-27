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
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider
} from '@mui/material';
import {
  Receipt,
  Visibility,
  CheckCircle,
  Schedule
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { statements, getServiceInfo } from '../data/mockData';

const StatementList: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useApp();
  const [selectedMonth, setSelectedMonth] = useState('2024-11');

  // 現在のユーザーの明細のみフィルタリング
  const userStatements = statements.filter(s => s.memberId === currentUser.id);
  const currentStatement = userStatements.find(s => s.yearMonth === selectedMonth);

  // 利用可能な月一覧（実際にはAPIから取得）
  const availableMonths = [
    { value: '2024-11', label: '2024年11月' },
    { value: '2024-10', label: '2024年10月' },
    { value: '2024-09', label: '2024年9月' },
  ];

  const getStatusInfo = (status: string) => {
    const statusMap = {
      draft: { label: '下書き', color: '#757575', icon: <Schedule /> },
      confirmed: { label: '確定', color: '#2196F3', icon: <CheckCircle /> },
      closed: { label: '締切済み', color: '#4CAF50', icon: <CheckCircle /> }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.draft;
  };

  const handleViewDetail = (statementId: string) => {
    navigate(`/statements/${statementId}`);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          明細一覧
        </Typography>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>月を選択</InputLabel>
          <Select
            value={selectedMonth}
            label="月を選択"
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            {availableMonths.map((month) => (
              <MenuItem key={month.value} value={month.value}>
                {month.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {currentStatement ? (
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h5" gutterBottom>
                  {availableMonths.find(m => m.value === selectedMonth)?.label} の明細
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Chip 
                    label={getStatusInfo(currentStatement.status).label}
                    sx={{ backgroundColor: getStatusInfo(currentStatement.status).color, color: 'white' }}
                    icon={getStatusInfo(currentStatement.status).icon}
                  />
                  <Typography variant="h6" color="primary">
                    合計: ¥{currentStatement.finalAmount.toLocaleString()}
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="contained"
                startIcon={<Visibility />}
                onClick={() => handleViewDetail(currentStatement.id)}
              >
                詳細を見る
              </Button>
            </Box>

            <Grid container spacing={3}>
              {/* サマリーカード */}
              <Grid
                size={{
                  xs: 12,
                  md: 4
                }}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">
                      請求サマリー
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">基本料金合計:</Typography>
                      <Typography variant="body2">¥{currentStatement.totalAmount.toLocaleString()}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">消費税:</Typography>
                      <Typography variant="body2">¥{currentStatement.totalTax.toLocaleString()}</Typography>
                    </Box>
                    {currentStatement.pointsUsed > 0 && (
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="success.main">ポイント割引:</Typography>
                        <Typography variant="body2" color="success.main">
                          -¥{currentStatement.pointsUsed.toLocaleString()}
                        </Typography>
                      </Box>
                    )}
                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body1" fontWeight="bold">最終請求額:</Typography>
                      <Typography variant="body1" fontWeight="bold" color="primary">
                        ¥{currentStatement.finalAmount.toLocaleString()}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* サービス別明細 */}
              <Grid
                size={{
                  xs: 12,
                  md: 8
                }}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">
                      サービス別明細
                    </Typography>
                    <List>
                      {currentStatement.services.map((service, index) => {
                        const serviceInfo = getServiceInfo(service.serviceType);
                        return (
                          <React.Fragment key={service.serviceId}>
                            <ListItem>
                              <ListItemAvatar>
                                <Avatar sx={{ backgroundColor: serviceInfo.color }}>
                                  {serviceInfo.icon}
                                </Avatar>
                              </ListItemAvatar>
                              <ListItemText
                                primary={service.serviceName}
                                secondary={
                                  <Box sx={{ mt: 1 }}>
                                    <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                                      <Typography variant="body2">
                                        基本料金: ¥{service.baseAmount.toLocaleString()}
                                      </Typography>
                                      <Typography variant="body2">
                                        税額: ¥{service.taxAmount.toLocaleString()}
                                      </Typography>
                                      {service.pointDiscount > 0 && (
                                        <Typography variant="body2" color="success.main">
                                          ポイント割引: -¥{service.pointDiscount.toLocaleString()}
                                        </Typography>
                                      )}
                                    </Box>
                                    <Typography variant="body1" fontWeight="bold" sx={{ mt: 1 }}>
                                      請求額: ¥{service.finalAmount.toLocaleString()}
                                    </Typography>
                                  </Box>
                                }
                              />
                            </ListItem>
                            {index < currentStatement.services.length - 1 && <Divider />}
                          </React.Fragment>
                        );
                      })}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* 過去の明細一覧 */}
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                過去の明細
              </Typography>
              <Grid container spacing={2}>
                {availableMonths.slice(1).map((month) => (
                  <Grid
                    key={month.value}
                    size={{
                      xs: 12,
                      sm: 6,
                      md: 4
                    }}>
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        cursor: 'pointer',
                        '&:hover': { 
                          backgroundColor: '#f5f5f5' 
                        } 
                      }}
                      onClick={() => setSelectedMonth(month.value)}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar sx={{ backgroundColor: '#1976d2', mr: 2 }}>
                            <Receipt />
                          </Avatar>
                          <Box>
                            <Typography variant="h6">
                              {month.label}
                            </Typography>
                            <Chip 
                              label="締切済み" 
                              size="small"
                              sx={{ backgroundColor: '#4CAF50', color: 'white' }}
                            />
                          </Box>
                        </Box>
                        <Typography variant="h5" color="primary">
                          ¥7,800
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          サービス数: 2件
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Receipt sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
            <Typography variant="h6" color="textSecondary" gutterBottom>
              選択された月の明細がありません
            </Typography>
            <Typography variant="body2" color="textSecondary">
              別の月を選択してください
            </Typography>
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default StatementList;