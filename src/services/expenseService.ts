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
    title: 'Cơm tấm Ba Ghiền & Trà sữa (Bữa trưa)',
    category: 'food',
    amount: 480000,
    paidBy: 'Bạn',
    time: 'Hôm nay · 12:45',
    participants: ['Bạn', 'Minh Anh', 'Linh Chi', 'Quang Huy'],
  },
  {
    id: 'exp-2',
    title: 'Vé Landmark 81 Skyview (4 vé)',
    category: 'ticket',
    amount: 1200000,
    paidBy: 'Minh Anh',
    time: 'Hôm qua · 09:00',
    participants: ['Bạn', 'Minh Anh', 'Linh Chi', 'Quang Huy'],
  },
  {
    id: 'exp-3',
    title: 'Taxi từ bến xe về Quận 1',
    category: 'transport',
    amount: 150000,
    paidBy: 'Linh Chi',
    time: '16/10 · 09:15',
    participants: ['Bạn', 'Minh Anh', 'Linh Chi', 'Quang Huy'],
  },
  {
    id: 'exp-4',
    title: 'Cà phê Chung cư 42 Nguyễn Huệ',
    category: 'food',
    amount: 240000,
    paidBy: 'Bạn',
    time: '16/10 · 15:30',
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
