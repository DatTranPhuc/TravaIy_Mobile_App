import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG, apiRequest } from './apiClient';

const WALLET_STORAGE_KEY = 'travaiy-wallet-docs';

export interface TravelDoc {
  id: string;
  type: 'ticket' | 'hotel' | 'id' | 'insurance';
  title: string;
  provider: string;
  code: string;
  time: string;
  isShared: boolean;
}

export const INITIAL_WALLET_DOCS: TravelDoc[] = [
  {
    id: 'doc-1',
    type: 'ticket',
    title: 'Vé Saigon Waterbus & Tham quan Bến Bạch Đằng',
    provider: 'Saigon Waterbus (Tuyến Quận 1 – Thanh Đa)',
    code: 'SWB-88291',
    time: '16/10/2026 · Khởi hành 16:00',
    isShared: true,
  },
  {
    id: 'doc-2',
    type: 'hotel',
    title: 'Xác nhận đặt phòng Saigon Riverfront Boutique',
    provider: '2 Phòng Deluxe · Quận 1 · 2 đêm',
    code: 'SG-91283',
    time: 'Nhận phòng 16/10 · Trả phòng 18/10',
    isShared: true,
  },
  {
    id: 'doc-3',
    type: 'id',
    title: 'Căn cước công dân gắn chip',
    provider: 'Cục Cảnh sát QLHC về TTXH',
    code: '07920300****',
    time: 'Hết hạn: 15/08/2035',
    isShared: false,
  },
  {
    id: 'doc-4',
    type: 'insurance',
    title: 'Bảo hiểm du lịch nội địa',
    provider: 'Bảo Việt Insurance · Hạn mức 100tr/người',
    code: 'BV-TRIP-771',
    time: 'Hiệu lực: 16/10 - 19/10/2026',
    isShared: true,
  },
];

export const walletService = {
  async getDocuments(): Promise<TravelDoc[]> {
    if (!API_CONFIG.useMock) {
      return apiRequest<TravelDoc[]>('/wallet/documents');
    }
    try {
      const saved = await AsyncStorage.getItem(WALLET_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TravelDoc[]) : INITIAL_WALLET_DOCS;
    } catch {
      return INITIAL_WALLET_DOCS;
    }
  },

  async addDocument(input: Omit<TravelDoc, 'id'>): Promise<TravelDoc[]> {
    if (!API_CONFIG.useMock) {
      await apiRequest<TravelDoc>('/wallet/documents', {
        method: 'POST',
        body: input,
      });
      return this.getDocuments();
    }

    const current = await this.getDocuments();
    const next: TravelDoc[] = [
      { ...input, id: `doc-${Date.now()}` },
      ...current,
    ];
    await AsyncStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(next));
    return next;
  },

  async deleteDocument(id: string): Promise<TravelDoc[]> {
    if (!API_CONFIG.useMock) {
      await apiRequest<void>(`/wallet/documents/${id}`, { method: 'DELETE' });
      return this.getDocuments();
    }

    const current = await this.getDocuments();
    const next = current.filter((d) => d.id !== id);
    await AsyncStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(next));
    return next;
  },
};
