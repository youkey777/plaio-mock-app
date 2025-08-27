import React from 'react';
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
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  Receipt,
  Download,
  CheckCircle,
  Schedule
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { statements, getServiceInfo } from '../data/mockData';

const StatementDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser } = useApp();

  const statement = statements.find(s => s.id === id && s.memberId === currentUser.id);

  if (!statement) {
    return (
      <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h6" color="textSecondary">
              明細が見つかりません
            </Typography>
            <Button
              variant="contained"
              startIcon={<ArrowBack />}
              onClick={() => navigate('/statements')}
              sx={{ mt: 2 }}
            >
              明細一覧に戻る
            </Button>
          </CardContent>
        </Card>
      </Container>
    );
  }

  const getStatusInfo = (status: string) => {
    const statusMap = {
      draft: { label: '下書き', color: '#757575', icon: <Schedule /> },
      confirmed: { label: '確定', color: '#2196F3', icon: <CheckCircle /> },
      closed: { label: '締切済み', color: '#4CAF50', icon: <CheckCircle /> }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.draft;
  };

  const handleBack = () => {
    navigate('/statements');
  };

  const handleDownload = () => {
    alert('PDFダウンロード機能（モック）');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      {/* ヘッダー */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={handleBack}
          >
            戻る
          </Button>
          <Typography variant="h4">
            明細詳細
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Download />}
          onClick={handleDownload}
        >
          PDF出力
        </Button>
      </Box>
      {/* 明細ヘッダー情報 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ backgroundColor: '#1976d2', mr: 2, width: 56, height: 56 }}>
                  <Receipt />
                </Avatar>
                <Box>
                  <Typography variant="h5">
                    2024年11月 明細
                  </Typography>
                  <Chip 
                    label={getStatusInfo(statement.status).label}
                    sx={{ backgroundColor: getStatusInfo(statement.status).color, color: 'white' }}
                    icon={getStatusInfo(statement.status).icon}
                  />
                </Box>
              </Box>
              <Box sx={{ display: 'flex', flex: 1, gap: 2, flexWrap: 'wrap' }}>
                <Chip label={`サービス数: ${statement.services.length}件`} variant="outlined" />
                {statement.pointsUsed > 0 && (
                  <Chip 
                    label={`ポイント利用: ${statement.pointsUsed}P`} 
                    variant="outlined"
                    color="success"
                  />
                )}
              </Box>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 6
              }}>
              <Paper sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
                <Typography variant="h6" gutterBottom>
                  請求金額
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>基本料金合計:</Typography>
                  <Typography>¥{statement.totalAmount.toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>消費税:</Typography>
                  <Typography>¥{statement.totalTax.toLocaleString()}</Typography>
                </Box>
                {statement.pointsUsed > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography color="success.main">ポイント割引:</Typography>
                    <Typography color="success.main">-¥{statement.pointsUsed.toLocaleString()}</Typography>
                  </Box>
                )}
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6">最終請求額:</Typography>
                  <Typography variant="h5" color="primary" fontWeight="bold">
                    ¥{statement.finalAmount.toLocaleString()}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      {/* サービス別詳細テーブル */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            サービス別詳細
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell>サービス</TableCell>
                  <TableCell align="right">基本料金</TableCell>
                  <TableCell align="right">消費税</TableCell>
                  <TableCell align="right">ポイント割引</TableCell>
                  <TableCell align="right">請求額</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {statement.services.map((service) => {
                  const serviceInfo = getServiceInfo(service.serviceType);
                  return (
                    <TableRow key={service.serviceId}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ backgroundColor: serviceInfo.color, mr: 2, width: 32, height: 32 }}>
                            <span style={{ fontSize: '16px' }}>{serviceInfo.icon}</span>
                          </Avatar>
                          <Box>
                            <Typography variant="body1" fontWeight="medium">
                              {service.serviceName}
                            </Typography>
                            <Chip 
                              label={serviceInfo.name}
                              size="small"
                              sx={{ backgroundColor: serviceInfo.color, color: 'white' }}
                            />
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        ¥{service.baseAmount.toLocaleString()}
                      </TableCell>
                      <TableCell align="right">
                        ¥{service.taxAmount.toLocaleString()}
                      </TableCell>
                      <TableCell align="right">
                        {service.pointDiscount > 0 ? (
                          <Typography color="success.main">
                            -¥{service.pointDiscount.toLocaleString()}
                          </Typography>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body1" fontWeight="bold">
                          ¥{service.finalAmount.toLocaleString()}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  );
                })}
                <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                  <TableCell colSpan={4}>
                    <Typography variant="h6">合計</Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="h6" color="primary" fontWeight="bold">
                      ¥{statement.finalAmount.toLocaleString()}
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* 注意事項・備考 */}
          <Box sx={{ mt: 3, p: 2, backgroundColor: '#f8f9fa', borderRadius: 1 }}>
            <Typography variant="h6" gutterBottom>
              注意事項
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
              • この明細は{statement.status === 'closed' ? '確定' : '暫定'}のものです。
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
              • ポイント割引は明細作成時点での利用可能ポイントから自動適用されます。
            </Typography>
            <Typography variant="body2" color="textSecondary">
              • ご不明な点がございましたら、カスタマーサポートまでお問い合わせください。
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default StatementDetail;