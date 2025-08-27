export interface FamilyMember {
  id: string;
  name: string;
  role: 'admin' | 'general';
  avatarColor: string;
}

export interface Service {
  id: string;
  name: string;
  type: 'sim' | 'water-server' | 'phone-insurance' | 'wimax';
  monthlyFee: number;
  planName: string;
  paymentType: 'prepaid' | 'postpaid';
  status: 'active' | 'inactive';
}

export interface Statement {
  id: string;
  memberId: string;
  yearMonth: string;
  services: ServiceStatement[];
  totalAmount: number;
  totalTax: number;
  pointsUsed: number;
  finalAmount: number;
  status: 'draft' | 'confirmed' | 'closed';
}

export interface ServiceStatement {
  serviceId: string;
  serviceName: string;
  serviceType: string;
  baseAmount: number;
  taxAmount: number;
  pointDiscount: number;
  finalAmount: number;
}

export interface PointTransaction {
  id: string;
  memberId: string;
  type: 'earn' | 'use' | 'transfer_in' | 'transfer_out';
  points: number;
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  date: string;
  expiryDate?: string;
}

export interface PointBalance {
  memberId: string;
  totalPoints: number;
  expiringPoints: number;
  expiryDate?: string;
}