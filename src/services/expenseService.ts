import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG, apiRequest } from './apiClient';

const EXPENSES_STORAGE_KEY = 'travaiy-trip-expenses';

export interface TripExpense {
  id: string;
  title: string;
  category: 'food' | 'transport' | 'ticket' | 'stay' | 'other';
  amount: number;
  paidBy: string;
  time: string;
  participants: string[];
}

export const INITIAL_TRIP_EXPENSES: TripExpense[] = [
  {
    id: 'exp-1',
    title: 'Hải sản Năm Đảnh (Bữa trưa)',
    category: 'food',
    amount: 780000,
    paidBy: 'Bạn',
    time: 'Hôm nay · 12:45',
    participants: ['Bạn', 'Minh Anh', 'Linh Chi', 'Quang Huy'],
  },
  {
    id: 'exp-2',
    title: 'Vé cáp treo Bà Nà Hills (4 vé)',
    category: 'ticket',
    amount: 3400000,
    paidBy: 'Minh Anh',
    time: 'Hôm qua · 08:30',
    participants: ['Bạn', 'Minh Anh', 'Linh Chi', 'Quang Huy'],
  },
  {
    id: 'exp-3',
    title: 'Taxi từ sân bay về khách sạn',
    category: 'transport',
    amount: 150000,
    paidBy: 'Linh Chi',
    time: '17/10 · 09:15',
    participants: ['Bạn', 'Minh Anh', 'Linh Chi', 'Quang Huy'],
  },
  {
    id: 'exp-4',
    title: 'Cà phê view biển Mỹ Khê',
    category: 'food',
    amount: 180000,
    paidBy: 'Bạn',
    time: '17/10 · 16:00',
    participants: ['Bạn', 'Minh Anh'],
  },
];

export const expenseService = {
  async getExpenses(): Promise<TripExpense[]> {
    if (!API_CONFIG.useMock) {
      return apiRequest<TripExpense[]>('/trips/active/expenses');
    }
    try {
      const saved = await AsyncStorage.getItem(EXPENSES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TripExpense[]) : INITIAL_TRIP_EXPENSES;
    } catch {
      return INITIAL_TRIP_EXPENSES;
    }
  },

  async addExpense(input: Omit<TripExpense, 'id'>): Promise<TripExpense[]> {
    if (!API_CONFIG.useMock) {
      await apiRequest<TripExpense>('/trips/active/expenses', {
        method: 'POST',
        body: input,
      });
      return this.getExpenses();
    }

    const current = await this.getExpenses();
    const next: TripExpense[] = [
      { ...input, id: `exp-${Date.now()}` },
      ...current,
    ];
    await AsyncStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(next));
    return next;
  },
};
