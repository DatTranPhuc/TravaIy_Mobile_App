import { STAYS } from '../src/features/travel/fixtures';
import {
  buildAdaptiveScenarioPreview,
  shiftTimeString,
} from '../src/features/travel/adaptiveSchedule';
import type { LocatedItem } from '../src/features/travel/model';

const sampleItems: LocatedItem[] = [
  {
    id: 'i1',
    time: '08:00',
    placeName: 'Mì Quảng Bà Mua',
    category: 'Ăn uống',
    note: 'Ăn sáng',
    cost: '55.000đ',
    duration: '45 phút',
    locked: false,
  },
  {
    id: 'i2',
    time: '10:00',
    placeName: 'Bán đảo Sơn Trà',
    category: 'Tham quan',
    note: 'Tham quan',
    cost: 'Miễn phí',
    duration: '2 giờ',
    locked: true,
  },
  {
    id: 'i3',
    time: '15:00',
    placeName: 'Bãi biển Mỹ Khê',
    category: 'Biển',
    note: 'Tắm biển',
    cost: 'Miễn phí',
    duration: '2 giờ',
    locked: false,
  },
];

test('shiftTimeString shifts unlocked times and clamps at 23:55', () => {
  expect(shiftTimeString('08:00', 60)).toBe('09:00');
  expect(shiftTimeString('23:30', 60)).toBe('23:55');
  expect(shiftTimeString('invalid', 60)).toBe('invalid');
});

test('delay scenario shifts unlocked items by +60 min while preserving locked items', () => {
  const preview = buildAdaptiveScenarioPreview('delay', 1, sampleItems, STAYS[0]);
  expect(preview.updatedItems[0].time).toBe('09:00');
  expect(preview.updatedItems[1].time).toBe('10:00');
  expect(preview.updatedItems[2].time).toBe('16:00');
});

test('rain scenario swaps first non-food unlocked outdoor item for indoor alternative', () => {
  const preview = buildAdaptiveScenarioPreview('rain', 1, sampleItems, STAYS[0]);
  expect(preview.updatedItems[2].category).toContain('Trong nhà');
});

test('rest scenario replaces a slot with relaxation at selected stay', () => {
  const preview = buildAdaptiveScenarioPreview('rest', 1, sampleItems, STAYS[0]);
  expect(preview.updatedItems.some((i) => i.placeName.includes(STAYS[0].name))).toBe(true);
});
