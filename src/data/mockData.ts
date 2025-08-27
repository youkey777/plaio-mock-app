import { FamilyMember, Service, Statement, PointTransaction, PointBalance } from '../types';

export type { FamilyMember, Service, Statement, PointTransaction, PointBalance };

// 家族構成データ
export const familyMembers: FamilyMember[] = [
  { id: 'father', name: '父', role: 'admin', avatarColor: '#2196F3' },
  { id: 'mother', name: '母', role: 'admin', avatarColor: '#E91E63' },
  { id: 'daughter', name: '娘', role: 'general', avatarColor: '#9C27B0' },
  { id: 'son', name: '息子', role: 'general', avatarColor: '#4CAF50' }
];

// サービス契約データ
export const services: Service[] = [
  // 父のサービス
  { 
    id: 'father-sim', 
    name: '格安SIM - 無制限プラン', 
    type: 'sim', 
    monthlyFee: 3000, 
    planName: '無制限プラン',
    paymentType: 'postpaid',
    status: 'active'
  },
  { 
    id: 'father-wimax', 
    name: 'WiMAXルーター', 
    type: 'wimax', 
    monthlyFee: 4500, 
    planName: 'ギガ放題プラス',
    paymentType: 'postpaid',
    status: 'active'
  },
  
  // 母のサービス
  { 
    id: 'mother-sim', 
    name: '格安SIM - 10GBプラン', 
    type: 'sim', 
    monthlyFee: 2500, 
    planName: '10GBプラン',
    paymentType: 'postpaid',
    status: 'active'
  },
  { 
    id: 'mother-water', 
    name: 'ウォーターサーバー', 
    type: 'water-server', 
    monthlyFee: 2800, 
    planName: 'スタンダードプラン',
    paymentType: 'postpaid',
    status: 'active'
  },
  
  // 娘のサービス
  { 
    id: 'daughter-sim', 
    name: '格安SIM - 20GBプラン', 
    type: 'sim', 
    monthlyFee: 2000, 
    planName: '20GBプラン',
    paymentType: 'prepaid',
    status: 'active'
  },
  { 
    id: 'daughter-insurance', 
    name: 'スマホ保険', 
    type: 'phone-insurance', 
    monthlyFee: 500, 
    planName: 'ベーシック保険',
    paymentType: 'prepaid',
    status: 'active'
  },
  
  // 息子のサービス
  { 
    id: 'son-sim', 
    name: '格安SIM - 5GBプラン', 
    type: 'sim', 
    monthlyFee: 1500, 
    planName: '5GBプラン',
    paymentType: 'postpaid',
    status: 'active'
  }
];

// 明細データ（2024年11月分）
export const statements: Statement[] = [
  {
    id: 'father-2024-11',
    memberId: 'father',
    yearMonth: '2024-11',
    services: [
      {
        serviceId: 'father-sim',
        serviceName: '格安SIM - 無制限プラン',
        serviceType: 'sim',
        baseAmount: 3000,
        taxAmount: 300,
        pointDiscount: 200,
        finalAmount: 3100
      },
      {
        serviceId: 'father-wimax',
        serviceName: 'WiMAXルーター',
        serviceType: 'wimax',
        baseAmount: 4500,
        taxAmount: 450,
        pointDiscount: 0,
        finalAmount: 4950
      }
    ],
    totalAmount: 7500,
    totalTax: 750,
    pointsUsed: 200,
    finalAmount: 8050,
    status: 'confirmed'
  },
  {
    id: 'mother-2024-11',
    memberId: 'mother',
    yearMonth: '2024-11',
    services: [
      {
        serviceId: 'mother-sim',
        serviceName: '格安SIM - 10GBプラン',
        serviceType: 'sim',
        baseAmount: 2500,
        taxAmount: 250,
        pointDiscount: 150,
        finalAmount: 2600
      },
      {
        serviceId: 'mother-water',
        serviceName: 'ウォーターサーバー',
        serviceType: 'water-server',
        baseAmount: 2800,
        taxAmount: 280,
        pointDiscount: 100,
        finalAmount: 2980
      }
    ],
    totalAmount: 5300,
    totalTax: 530,
    pointsUsed: 250,
    finalAmount: 5580,
    status: 'confirmed'
  },
  {
    id: 'daughter-2024-11',
    memberId: 'daughter',
    yearMonth: '2024-11',
    services: [
      {
        serviceId: 'daughter-sim',
        serviceName: '格安SIM - 20GBプラン',
        serviceType: 'sim',
        baseAmount: 2000,
        taxAmount: 200,
        pointDiscount: 50,
        finalAmount: 2150
      },
      {
        serviceId: 'daughter-insurance',
        serviceName: 'スマホ保険',
        serviceType: 'phone-insurance',
        baseAmount: 500,
        taxAmount: 50,
        pointDiscount: 0,
        finalAmount: 550
      }
    ],
    totalAmount: 2500,
    totalTax: 250,
    pointsUsed: 50,
    finalAmount: 2700,
    status: 'confirmed'
  },
  {
    id: 'son-2024-11',
    memberId: 'son',
    yearMonth: '2024-11',
    services: [
      {
        serviceId: 'son-sim',
        serviceName: '格安SIM - 5GBプラン',
        serviceType: 'sim',
        baseAmount: 1500,
        taxAmount: 150,
        pointDiscount: 20,
        finalAmount: 1630
      }
    ],
    totalAmount: 1500,
    totalTax: 150,
    pointsUsed: 20,
    finalAmount: 1630,
    status: 'confirmed'
  }
];

// ポイント残高データ
export const pointBalances: PointBalance[] = [
  { memberId: 'father', totalPoints: 1250, expiringPoints: 300, expiryDate: '2024-12-31' },
  { memberId: 'mother', totalPoints: 850, expiringPoints: 150, expiryDate: '2025-01-15' },
  { memberId: 'daughter', totalPoints: 300, expiringPoints: 0 },
  { memberId: 'son', totalPoints: 120, expiringPoints: 50, expiryDate: '2024-12-15' }
];

// ポイント取引履歴データ
export const pointTransactions: PointTransaction[] = [
  {
    id: 'tx-001',
    memberId: 'father',
    type: 'earn',
    points: 500,
    balanceBefore: 750,
    balanceAfter: 1250,
    description: '月間利用特典',
    date: '2024-11-01'
  },
  {
    id: 'tx-002',
    memberId: 'father',
    type: 'use',
    points: -200,
    balanceBefore: 1450,
    balanceAfter: 1250,
    description: 'SIM料金割引',
    date: '2024-11-15'
  },
  {
    id: 'tx-003',
    memberId: 'mother',
    type: 'earn',
    points: 300,
    balanceBefore: 550,
    balanceAfter: 850,
    description: '紹介特典',
    date: '2024-11-10'
  },
  {
    id: 'tx-004',
    memberId: 'mother',
    type: 'use',
    points: -250,
    balanceBefore: 1100,
    balanceAfter: 850,
    description: '月額料金割引',
    date: '2024-11-20'
  },
  {
    id: 'tx-005',
    memberId: 'daughter',
    type: 'transfer_in',
    points: 100,
    balanceBefore: 200,
    balanceAfter: 300,
    description: '父からの譲渡',
    date: '2024-11-05'
  },
  {
    id: 'tx-006',
    memberId: 'son',
    type: 'earn',
    points: 140,
    balanceBefore: 0,
    balanceAfter: 120,
    description: '初回契約特典',
    date: '2024-11-03'
  }
];

// サービスタイプ別のアイコンと色を取得する関数
export const getServiceInfo = (type: string) => {
  const serviceMap = {
    sim: { name: 'SIM', color: '#2196F3', icon: '📱' },
    'water-server': { name: 'ウォーターサーバー', color: '#00BCD4', icon: '💧' },
    'phone-insurance': { name: 'スマホ保険', color: '#FF9800', icon: '🛡️' },
    wimax: { name: 'WiMAX', color: '#4CAF50', icon: '📡' }
  };
  return serviceMap[type as keyof typeof serviceMap] || { name: type, color: '#757575', icon: '📋' };
};