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
    title: 'Vé máy bay khứ hồi Sài Gòn – Đà Nẵng',
    provider: 'Vietjet Air (Chuyến bay VJ628)',
    code: 'VJ-88291',
    time: '17/10/2026 · Khởi hành 06:15',
    isShared: true,
  },
  {
    id: 'doc-2',
    type: 'hotel',
    title: 'Xác nhận đặt phòng Mây Biển Retreat',
    provider: '2 Phòng Deluxe hướng biển · 2 đêm',
    code: 'MB-91283',
    time: 'Nhận phòng 17/10 · Trả phòng 19/10',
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
    time: 'Hiệu lực: 17/10 - 20/10/2026',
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
