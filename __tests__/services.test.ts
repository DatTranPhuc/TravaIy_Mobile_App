const mockStore = new Map<string, string>();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (key: string) => mockStore.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      mockStore.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      mockStore.delete(key);
    }),
  },
}));

import { INITIAL_WIZARD_DATA } from '../src/data/mockData';
import {
  authService,
  expenseService,
  getAuthToken,
  tripService,
  walletService,
} from '../src/services';

beforeEach(() => {
  mockStore.clear();
});

test('authService logs in, saves token, and logs out cleanly', async () => {
  const session = await authService.login('nam@travaiy.app', 'secret123');
  expect(session.user.name).toBe('nam');
  expect(await getAuthToken()).toBe(session.token);

  await authService.logout();
  expect(await getAuthToken()).toBeNull();
});

test('tripService generates and persists active trip plan', async () => {
  const plan = await tripService.generateTripPlan(INITIAL_WIZARD_DATA);
  expect(plan.destination).toBe(INITIAL_WIZARD_DATA.destination);
  expect(plan.daysSchedule.length).toBeGreaterThan(0);

  const restored = await tripService.getActiveTrip();
  expect(restored.id).toBe(plan.id);
});

test('walletService adds and deletes documents with persistence', async () => {
  const afterAdd = await walletService.addDocument({
    type: 'ticket',
    title: 'Vé tàu hỏa Đà Nẵng – Huế',
    provider: 'Đường sắt Việt Nam',
    code: 'SE2-881',
    time: '19/10/2026 · 08:30',
    isShared: true,
  });
  expect(afterAdd[0].title).toBe('Vé tàu hỏa Đà Nẵng – Huế');

  const addedId = afterAdd[0].id;
  const afterDelete = await walletService.deleteDocument(addedId);
  expect(afterDelete.some((d) => d.id === addedId)).toBe(false);
});

test('expenseService appends and persists trip expenses', async () => {
  const initial = await expenseService.getExpenses();
  const next = await expenseService.addExpense({
    title: 'Bánh mì Phượng Hội An',
    category: 'food',
    amount: 140000,
    paidBy: 'Bạn',
    time: 'Vừa xong',
    participants: ['Bạn', 'Minh Anh'],
  });
  expect(next.length).toBe(initial.length + 1);
  expect(next[0].amount).toBe(140000);
});
