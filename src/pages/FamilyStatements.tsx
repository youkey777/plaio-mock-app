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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert
} from '@mui/material';
import {
  ExpandMore,
  Receipt,
  Visibility,
  FileDownload
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { statements, familyMembers, getServiceInfo } from '../data/mockData';

const FamilyStatements: React.FC = () => {
  const navigate = useNavigate();
  const { isAdmin } = useApp();
  const [selectedMonth, setSelectedMonth] = useState('2024-11');
  const [expandedMember, setExpandedMember] = useState<string | false>(false);

  if (!isAdmin) {
    return (
      <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
        <Alert severity="warning">
          この機能は管理者のみ利用できます。
        </Alert>
      </Container>
    );
  }

  // 利用可能な月一覧
  const availableMonths = [
    { value: '2024-11', label: '2024年11月' },
    { value: '2024-10', label: '2024年10月' },
    { value: '2024-09', label: '2024年9月' },
  ];

  // 選択された月の全家族の明細
  const monthlyStatements = statements.filter(s => s.yearMonth === selectedMonth);
  
  // 家族全体の合計
  const totalAmount = monthlyStatements.reduce((sum, s) => sum + s.finalAmount, 0);
  const totalBaseAmount = monthlyStatements.reduce((sum, s) => sum + s.totalAmount, 0);
  const totalTax = monthlyStatements.reduce((sum, s) => sum + s.totalTax, 0);
  const totalPointsUsed = monthlyStatements.reduce((sum, s) => sum + s.pointsUsed, 0);

  const handleAccordionChange = (memberId: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedMember(isExpanded ? memberId : false);
  };

  const handleViewIndividualDetail = (statementId: string) => {
    navigate(`/statements/${statementId}`);
  };

  const handleExportFamily = () => {
    alert('家族全体の明細をCSV出力（モック機能）');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          家族明細閲覧
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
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
          <Button
            variant="contained"
            startIcon={<FileDownload />}
            onClick={handleExportFamily}
          >
            一括出力
          </Button>
        </Box>
      </Box>
      {/* 家族全体のサマリー */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {availableMonths.find(m => m.value === selectedMonth)?.label} 家族全体サマリー
          </Typography>
          <Grid container spacing={3}>
            <Grid
              size={{
                xs: 12,
                md: 8
              }}>
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>項目</TableCell>
                      <TableCell align="right">金額</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>基本料金合計</TableCell>
                      <TableCell align="right">¥{totalBaseAmount.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>消費税合計</TableCell>
                      <TableCell align="right">¥{totalTax.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>ポイント割引合計</TableCell>
                      <TableCell align="right" style={{ color: '#4CAF50' }}>
                        -¥{totalPointsUsed.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
                      <TableCell>
                        <Typography variant="h6">最終請求額合計</Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="h6" color="primary" fontWeight="bold">
                          ¥{totalAmount.toLocaleString()}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
            <Grid
              size={{
                xs: 12,
                md: 4
              }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Paper sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" color="primary" gutterBottom>
                    家族数
                  </Typography>
                  <Typography variant="h4">
                    {familyMembers.length}人
                  </Typography>
                </Paper>
                <Paper sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" color="secondary" gutterBottom>
                    総サービス数
                  </Typography>
                  <Typography variant="h4">
                    {monthlyStatements.reduce((sum, s) => sum + s.services.length, 0)}件
                  </Typography>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      {/* 家族別明細アコーディオン */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            家族別明細詳細
          </Typography>
          {familyMembers.map((member) => {
            const memberStatement = monthlyStatements.find(s => s.memberId === member.id);
            return (
              <Accordion
                key={member.id}
                expanded={expandedMember === member.id}
                onChange={handleAccordionChange(member.id)}
                sx={{ mb: 1 }}
              >
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', pr: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ backgroundColor: member.avatarColor }}>
                        {member.name[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="h6">
                          {member.name}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Chip 
                            label={member.role === 'admin' ? '管理者' : '一般'}
                            size="small"
                            color={member.role === 'admin' ? 'primary' : 'default'}
                          />
                          {memberStatement && (
                            <Chip 
                              label={`${memberStatement.services.length}サービス`}
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="h6" color="primary">
                        ¥{memberStatement?.finalAmount.toLocaleString() || 0}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {memberStatement ? '明細あり' : '利用なし'}
                      </Typography>
                    </Box>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  {memberStatement ? (
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h6">
                          サービス別明細
                        </Typography>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Visibility />}
                          onClick={() => handleViewIndividualDetail(memberStatement.id)}
                        >
                          詳細を見る
                        </Button>
                      </Box>
                      <TableContainer component={Paper} variant="outlined">
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell>サービス</TableCell>
                              <TableCell align="right">基本料金</TableCell>
                              <TableCell align="right">税額</TableCell>
                              <TableCell align="right">ポイント割引</TableCell>
                              <TableCell align="right">請求額</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {memberStatement.services.map((service) => {
                              const serviceInfo = getServiceInfo(service.serviceType);
                              return (
                                <TableRow key={service.serviceId}>
                                  <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                      <Avatar 
                                        sx={{ 
                                          backgroundColor: serviceInfo.color, 
                                          width: 24, 
                                          height: 24, 
                                          mr: 1,
                                          fontSize: '12px'
                                        }}
                                      >
                                        {serviceInfo.icon}
                                      </Avatar>
                                      {service.serviceName}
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
                                    ) : '-'}
                                  </TableCell>
                                  <TableCell align="right">
                                    <Typography fontWeight="bold">
                                      ¥{service.finalAmount.toLocaleString()}
                                    </Typography>
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                            <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                              <TableCell colSpan={4}>
                                <Typography fontWeight="bold">合計</Typography>
                              </TableCell>
                              <TableCell align="right">
                                <Typography fontWeight="bold" color="primary">
                                  ¥{memberStatement.finalAmount.toLocaleString()}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 3 }}>
                      <Receipt sx={{ fontSize: 48, color: '#ccc', mb: 1 }} />
                      <Typography variant="body2" color="textSecondary">
                        この月は利用がありません
                      </Typography>
                    </Box>
                  )}
                </AccordionDetails>
              </Accordion>
            );
          })}
        </CardContent>
      </Card>
    </Container>
  );
};

export default FamilyStatements;