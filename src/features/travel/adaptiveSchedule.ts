import { LocalImages } from '../../assets/images';
import type { LocatedItem, Stay } from './model';

export type AdaptiveScenarioId = 'delay' | 'rain' | 'rest';

export interface AdaptiveScenarioPreview {
  title: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  updatedItems: LocatedItem[];
}

export function shiftTimeString(time: string, deltaMinutes: number): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return time;
  const total = Number(match[1]) * 60 + Number(match[2]) + deltaMinutes;
  const wrapped = Math.max(0, Math.min(23 * 60 + 55, total));
  const hh = String(Math.floor(wrapped / 60)).padStart(2, '0');
  const mm = String(wrapped % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function buildAdaptiveScenarioPreview(
  scenario: AdaptiveScenarioId,
  dayNumber: number,
  items: LocatedItem[],
  stay: Stay
): AdaptiveScenarioPreview {
  if (scenario === 'delay') {
    const updatedItems = items.map((item) =>
      item.locked ? item : { ...item, time: shiftTimeString(item.time, 60) }
    );
    return {
      title: 'Khởi hành trễ 60 phút',
      summary: 'Lumi dời khung giờ các hoạt động chưa khóa thêm +60 phút để không bị gấp.',
      beforeLabel: `${items[0]?.time || '08:00'} · ${items[0]?.placeName || 'Hoạt động đầu ngày'}`,
      afterLabel: `${updatedItems[0]?.time || '09:00'} · ${updatedItems[0]?.placeName || 'Hoạt động đầu ngày'}`,
      updatedItems,
    };
  }

  if (scenario === 'rain') {
    const targetIndex = Math.max(
      0,
      items.findIndex((i) => !i.locked && i.category !== 'Ăn uống')
    );
    const original = items[targetIndex];
    const replacement: LocatedItem = {
      ...(original || {
        id: `rain-${Date.now()}`,
        time: '15:00',
        cost: '65.000đ',
        duration: '1.5 giờ',
      }),
      placeName: 'Bảo tàng & Cà phê Phố Cổ trong nhà',
      category: 'Trong nhà · Tránh mưa',
      note: 'Đề xuất bởi Lumi khi chiều có mưa: không gian ấm cúng, gần trung tâm.',
      image: LocalImages.dalatCabin as any,
    };
    const updatedItems = items.map((it, idx) =>
      idx === targetIndex ? replacement : it
    );
    return {
      title: 'Chiều nay có mưa',
      summary: 'Đổi điểm ngoài trời sang không gian trong nhà có mái che và đồ uống ấm.',
      beforeLabel: original ? `${original.time} · ${original.placeName}` : 'Hoạt động ngoài trời',
      afterLabel: `${replacement.time} · ${replacement.placeName}`,
      updatedItems,
    };
  }

  const restIndex = items.length > 2 ? items.length - 2 : 0;
  const removed = items[restIndex];
  const restItem: LocatedItem = {
    id: `rest-${dayNumber}-${Date.now()}`,
    time: removed?.time || '14:30',
    placeName: `Nghỉ ngơi thư giãn tại ${stay.name}`,
    category: 'Nghỉ ngơi',
    note: 'Giảm nhịp độ theo nhu cầu nhóm, nạp lại năng lượng trước buổi tối.',
    cost: 'Miễn phí',
    duration: '1.5 giờ',
    image: stay.image,
  };
  const updatedItems = items.map((it, idx) => (idx === restIndex ? restItem : it));
  return {
    title: 'Nhóm muốn nghỉ ngơi',
    summary: 'Giảm bớt 1 điểm di chuyển để cả nhóm có thời gian nghỉ tại chỗ ở.',
    beforeLabel: removed ? `${removed.time} · ${removed.placeName}` : 'Hoạt động buổi chiều',
    afterLabel: `${restItem.time} · ${restItem.placeName}`,
    updatedItems,
  };
}
