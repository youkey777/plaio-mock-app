import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider
} from '@mui/material';
import {
  TrendingUp,
  Receipt,
  Stars,
  Group
} from '@mui/icons-material';
import { useApp } from '../contexts/AppContext';
import { statements, pointBalances, services, getServiceInfo } from '../data/mockData';

const Dashboard: React.FC = () => {
  const { currentUser, isAdmin } = useApp();
  
  // 現在のユーザーの明細を取得
  const currentStatement = statements.find(s => s.memberId === currentUser.id);
  const currentPoints = pointBalances.find(p => p.memberId === currentUser.id);
  const userServices = services.filter(s => s.id.startsWith(currentUser.id));
  
  // 家族全体の統計（管理者のみ）
  const totalFamilyAmount = statements.reduce((sum, s) => sum + s.finalAmount, 0);
  const totalFamilyPoints = pointBalances.reduce((sum, p) => sum + p.totalPoints, 0);

  const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = 
    ({ title, value, icon, color }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h5" component="div">
              {value}
            </Typography>
          </Box>
          <Avatar sx={{ backgroundColor: color, width: 56, height: 56 }}>
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        ダッシュボード
      </Typography>
      <Grid container spacing={3}>
        {/* 統計カード */}
        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3
          }}>
          <StatCard
            title="今月の明細"
            value={`¥${currentStatement?.finalAmount.toLocaleString() || 0}`}
            icon={<Receipt />}
            color="#2196F3"
          />
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3
          }}>
          <StatCard
            title="保有ポイント"
            value={`${currentPoints?.totalPoints.toLocaleString() || 0}P`}
            icon={<Stars />}
            color="#FF9800"
          />
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3
          }}>
          <StatCard
            title="契約サービス"
            value={`${userServices.length}件`}
            icon={<TrendingUp />}
            color="#4CAF50"
          />
        </Grid>
        {isAdmin && (
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md: 3
            }}>
            <StatCard
              title="家族合計"
              value={`¥${totalFamilyAmount.toLocaleString()}`}
              icon={<Group />}
              color="#9C27B0"
            />
          </Grid>
        )}

        {/* 契約中サービス一覧 */}
        <Grid
          size={{
            xs: 12,
            md: 6
          }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                契約中のサービス
              </Typography>
              <List>
                {userServices.map((service, index) => {
                  const serviceInfo = getServiceInfo(service.type);
                  return (
                    <React.Fragment key={service.id}>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ backgroundColor: serviceInfo.color }}>
                            {serviceInfo.icon}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={service.planName}
                          secondary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                              <Chip 
                                label={serviceInfo.name}
                                size="small"
                                sx={{ backgroundColor: serviceInfo.color, color: 'white' }}
                              />
                              <Typography variant="body2" color="textSecondary">
                                月額 ¥{service.monthlyFee.toLocaleString()}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < userServices.length - 1 && <Divider />}
                    </React.Fragment>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* ポイント情報 */}
        <Grid
          size={{
            xs: 12,
            md: 6
          }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                ポイント情報
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1">
                    現在の保有ポイント
                  </Typography>
                  <Typography variant="h6" color="primary">
                    {currentPoints?.totalPoints.toLocaleString()}P
                  </Typography>
                </Box>
                {currentPoints?.expiringPoints && currentPoints.expiringPoints > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="warning.main">
                      期限間近のポイント
                    </Typography>
                    <Typography variant="body2" color="warning.main">
                      {currentPoints.expiringPoints}P ({currentPoints.expiryDate})
                    </Typography>
                  </Box>
                )}
                {isAdmin && (
                  <Box sx={{ mt: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
                    <Typography variant="body2" gutterBottom>
                      家族全体のポイント
                    </Typography>
                    <Typography variant="h6" color="primary">
                      {totalFamilyPoints.toLocaleString()}P
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* 今月の明細詳細 */}
        <Grid size={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                今月の明細詳細 (2024年11月)
              </Typography>
              {currentStatement ? (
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
                                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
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
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 2, backgroundColor: '#f8f9fa' }}>
                    <Typography variant="h6">
                      合計請求額
                    </Typography>
                    <Typography variant="h6" color="primary">
                      ¥{currentStatement.finalAmount.toLocaleString()}
                    </Typography>
                  </Box>
                </List>
              ) : (
                <Typography color="textSecondary">
                  明細データがありません
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;