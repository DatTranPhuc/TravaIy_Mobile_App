import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_SAIGON_WIZARD_DATA, INITIAL_PREFERENCES } from '../../data/mockData';
import {
  expenseService,
  INITIAL_TRIP_EXPENSES,
  INITIAL_WALLET_DOCS,
  tripService,
  walletService,
  type TravelDoc,
  type TripExpense,
} from '../../services';
import type { TripWizardData, UserPreferences } from '../../types/travel';
import {
  createAdaptiveSuggestion,
  matchesPlan,
  type AdaptiveScenario,
  type AdaptiveSuggestion,
} from './adaptive';
import { groupMembers } from './coreLoop';
import { INITIAL_PLAN, SAIGON_PLAN, SAMPLE_PHOTOS } from './fixtures';
import type { ActivePlan, PhotoMoment } from './model';

export type GroupMessage = {
  id: string;
  sender: string;
  text: string;
  sentAt: string;
  mine: boolean;
};

export type SharedPlace = {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  sharedBy: string;
};

export type Entitlement = {
  tier: 'free' | 'solo' | 'group';
  used: number;
  requests: string[];
};

const DEFAULT_GROUP_MESSAGES: GroupMessage[] = [
  {
    id: 'sample-1',
    sender: 'Linh Chi',
    text: 'Mọi người nhớ mang áo mưa nhé, chiều có thể mưa nhẹ.',
    sentAt: '09:20',
    mine: false,
  },
  {
    id: 'sample-2',
    sender: 'Hoàng Nam',
    text: 'Mình đã cập nhật lịch trình chung rồi.',
    sentAt: '09:24',
    mine: false,
  },
];

interface TravelContextType {
  plan: ActivePlan;
  setPlan: (plan: ActivePlan) => void;
  wizardData: TripWizardData;
  setWizardData: React.Dispatch<React.SetStateAction<TripWizardData>>;
  userName: string;
  setUserName: (name: string) => void;
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  trips: ActivePlan[];
  tripStatuses: Record<string, 'planned' | 'active' | 'completed'>;
  setTripStatuses: React.Dispatch<
    React.SetStateAction<Record<string, 'planned' | 'active' | 'completed'>>
  >;
  members: { id: string; name: string; color: string }[];
  tripVotes: Record<string, string>;
  castVote: (optionId: string) => void;
  completedActivities: Record<string, string[]>;
  toggleActivity: (id: string) => void;
  skippedActivities: Record<string, string[]>;
  skipActivity: (id: string) => void;
  restoreSkippedActivity: (id: string) => void;
  groupMessages: GroupMessage[];
  sendGroupMessage: (text: string) => void;
  adaptive: AdaptiveSuggestion | null;
  triggerAdaptive: (scenario: AdaptiveScenario) => string;
  readAdaptive: () => void;
  dismissAdaptive: () => void;
  applyAdaptive: () => string;
  undoAdaptive: () => string;
  startAdaptiveDemo: () => void;
  accessFor: (id: string) => Entitlement;
  accessLimit: (tier: 'free' | 'solo' | 'group') => number;
  selectAccess: (id: string, tier: 'free' | 'solo' | 'group') => void;
  consumeAI: (id: string, requestId: string) => boolean;
  photos: PhotoMoment[];
  addPhoto: (photo: PhotoMoment) => void;
  updatePhoto: (id: string, patch: Partial<PhotoMoment>) => void;
  likedPosts: Record<string, boolean>;
  toggleLike: (id: string) => void;
  sharedPlaces: SharedPlace[];
  sharePlace: (place: SharedPlace) => void;
  walletDocs: TravelDoc[];
  addWalletDoc: (doc: Omit<TravelDoc, 'id'>) => Promise<void>;
  removeWalletDoc: (id: string) => Promise<void>;
  expenses: TripExpense[];
  addTripExpense: (expense: Omit<TripExpense, 'id'>) => Promise<void>;
  autoGuidePending: boolean;
  setAutoGuidePending: (pending: boolean) => void;
  resetToInitial: () => void;
}

const TravelContext = createContext<TravelContextType | null>(null);

export function TravelProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlanState] = useState<ActivePlan>(SAIGON_PLAN);
  const [wizardData, setWizardData] = useState<TripWizardData>(DEFAULT_SAIGON_WIZARD_DATA);
  const [userName, setUserName] = useState<string>('Hoàng Nam');
  const [preferences, setPreferences] = useState<UserPreferences>(INITIAL_PREFERENCES);
  const [trips, setTrips] = useState<ActivePlan[]>([SAIGON_PLAN]);
  const [tripStatuses, setTripStatuses] = useState<
    Record<string, 'planned' | 'active' | 'completed'>
  >({});
  const [entitlements, setEntitlements] = useState<Record<string, Entitlement>>({});
  const [votes, setVotes] = useState<Record<string, Record<string, string>>>({});
  const [completedActivities, setCompletedActivities] = useState<Record<string, string[]>>({});
  const [skippedActivities, setSkippedActivities] = useState<Record<string, string[]>>({});
  const [groupMessages, setGroupMessages] = useState<GroupMessage[]>(DEFAULT_GROUP_MESSAGES);
  const [adaptive, setAdaptive] = useState<AdaptiveSuggestion | null>(null);
  const [storedPhotos, setStoredPhotos] = useState<PhotoMoment[]>(SAMPLE_PHOTOS);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [sharedPlaces, setSharedPlaces] = useState<SharedPlace[]>([]);
  const [walletDocs, setWalletDocs] = useState<TravelDoc[]>(INITIAL_WALLET_DOCS);
  const [expenses, setExpenses] = useState<TripExpense[]>(INITIAL_TRIP_EXPENSES);
  const [autoGuidePending, setAutoGuidePending] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [loadedPlan, savedUser, loadedDocs, loadedExpenses] = await Promise.all([
          tripService.getActiveTrip(),
          AsyncStorage.getItem('travaiy-user'),
          walletService.getDocuments(),
          expenseService.getExpenses(),
        ]);
        if (!active) return;
        setPlanState(loadedPlan);
        if (savedUser) setUserName(savedUser);
        setWalletDocs(loadedDocs);
        setExpenses(loadedExpenses);
      } catch (err) {
        console.warn('Failed to hydrate app state:', err);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setTrips((prev) => {
      const existing = prev.find((t) => t.id === plan.id);
      if (existing && matchesPlan(existing, plan)) return prev;
      return [plan, ...prev.filter((t) => t.id !== plan.id)];
    });
  }, [plan]);

  const setPlan = (newPlan: ActivePlan) => {
    setPlanState(newPlan);
    tripService.saveActiveTrip(newPlan).catch(() => {});
  };

  const handleSetUserName = (name: string) => {
    setUserName(name);
    AsyncStorage.setItem('travaiy-user', name).catch(() => {});
  };

  const members = useMemo(() => groupMembers(plan), [plan]);
  const tripVotes = votes[plan.id] || {};
  const castVote = (optionId: string) =>
    setVotes((prev) => ({
      ...prev,
      [plan.id]: { ...(prev[plan.id] || {}), you: optionId },
    }));

  const toggleActivity = (id: string) =>
    setCompletedActivities((prev) => {
      const ids = prev[plan.id] || [];
      return {
        ...prev,
        [plan.id]: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
      };
    });

  const skipActivity = (id: string) =>
    setSkippedActivities((prev) => ({
      ...prev,
      [plan.id]: [...new Set([...(prev[plan.id] || []), id])],
    }));

  const restoreSkippedActivity = (id: string) =>
    setSkippedActivities((prev) => ({
      ...prev,
      [plan.id]: (prev[plan.id] || []).filter((value) => value !== id),
    }));

  const sendGroupMessage = (text: string) => {
    const value = text.trim();
    if (!value) return;
    const now = new Date();
    const sentAt = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setGroupMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'Bạn',
        text: value,
        sentAt,
        mine: true,
      },
    ]);
  };

  const currentAdaptive = adaptive?.tripId === plan.id ? adaptive : null;
  const triggerAdaptive = (scenario: AdaptiveScenario) => {
    if (currentAdaptive?.status === 'applied') {
      return 'Hoàn tác điều chỉnh hiện tại trước khi thử tình huống khác.';
    }
    const next = createAdaptiveSuggestion(plan, scenario, `adaptive-${Date.now()}`);
    if (!next) {
      return 'Chuyến đi chưa có hoạt động có thể đổi. Hãy dùng chuyến demo hoặc thêm hoạt động trước.';
    }
    setAdaptive(next);
    return '';
  };
  const readAdaptive = () => setAdaptive((prev) => (prev ? { ...prev, unread: false } : prev));
  const dismissAdaptive = () =>
    setAdaptive((prev) => (prev ? { ...prev, status: 'dismissed', unread: false } : prev));
  const applyAdaptive = () => {
    if (!currentAdaptive || currentAdaptive.status !== 'pending') {
      return 'Đề xuất này không còn chờ áp dụng.';
    }
    if (!matchesPlan(plan, currentAdaptive.before)) {
      return 'Lịch đã thay đổi. Hãy tạo lại đề xuất từ lịch hiện tại.';
    }
    setPlan(currentAdaptive.after);
    setAdaptive({ ...currentAdaptive, status: 'applied', unread: false });
    return '';
  };
  const undoAdaptive = () => {
    if (!currentAdaptive || currentAdaptive.status !== 'applied') {
      return 'Không có điều chỉnh để hoàn tác.';
    }
    if (!matchesPlan(plan, currentAdaptive.after)) {
      return 'Lịch đã được sửa thêm. Không thể hoàn tác tự động để tránh mất thay đổi.';
    }
    setPlan(currentAdaptive.before);
    setAdaptive({ ...currentAdaptive, status: 'undone', unread: false });
    return '';
  };
  const startAdaptiveDemo = () => {
    setPlan(JSON.parse(JSON.stringify(INITIAL_PLAN)) as ActivePlan);
    setAdaptive(null);
  };

  const accessFor = (id: string): Entitlement => entitlements[id] || { tier: 'free', used: 0, requests: [] };
  const accessLimit = (tier: 'free' | 'solo' | 'group') =>
    tier === 'free' ? 3 : tier === 'solo' ? 12 : 30;
  const selectAccess = (id: string, tier: 'free' | 'solo' | 'group') =>
    setEntitlements((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || { used: 0, requests: [] }), tier },
    }));
  const consumeAI = (id: string, requestId: string) => {
    const access = accessFor(id);
    if (access.requests.includes(requestId)) return true;
    if (access.used >= accessLimit(access.tier)) return false;
    setEntitlements((prev) => {
      const value = prev[id] || { tier: 'free' as const, used: 0, requests: [] };
      if (value.requests.includes(requestId) || value.used >= accessLimit(value.tier)) return prev;
      return {
        ...prev,
        [id]: { ...value, used: value.used + 1, requests: [...value.requests, requestId] },
      };
    });
    return true;
  };

  const photos = useMemo(() => storedPhotos.filter((p) => !p.trashedAt), [storedPhotos]);
  const addPhoto = (photo: PhotoMoment) => setStoredPhotos((prev) => [photo, ...prev]);
  const updatePhoto = (id: string, patch: Partial<PhotoMoment>) =>
    setStoredPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const toggleLike = (id: string) => setLikedPosts((p) => ({ ...p, [id]: !p[id] }));
  const sharePlace = (place: SharedPlace) =>
    setSharedPlaces((p) => (p.some((x) => x.id === place.id) ? p : [...p, place]));

  const addWalletDoc = async (doc: Omit<TravelDoc, 'id'>) => {
    const next = await walletService.addDocument(doc);
    setWalletDocs(next);
  };

  const removeWalletDoc = async (id: string) => {
    const next = await walletService.deleteDocument(id);
    setWalletDocs(next);
  };

  const addTripExpense = async (expense: Omit<TripExpense, 'id'>) => {
    const next = await expenseService.addExpense(expense);
    setExpenses(next);
  };

  const resetToInitial = () => {
    setPlan(SAIGON_PLAN);
    setWizardData(DEFAULT_SAIGON_WIZARD_DATA);
  };

  return (
    <TravelContext.Provider
      value={{
        plan,
        setPlan,
        wizardData,
        setWizardData,
        userName,
        setUserName: handleSetUserName,
        preferences,
        setPreferences,
        trips,
        tripStatuses,
        setTripStatuses,
        members,
        tripVotes,
        castVote,
        completedActivities,
        toggleActivity,
        skippedActivities,
        skipActivity,
        restoreSkippedActivity,
        groupMessages,
        sendGroupMessage,
        adaptive: currentAdaptive,
        triggerAdaptive,
        readAdaptive,
        dismissAdaptive,
        applyAdaptive,
        undoAdaptive,
        startAdaptiveDemo,
        accessFor,
        accessLimit,
        selectAccess,
        consumeAI,
        photos,
        addPhoto,
        updatePhoto,
        likedPosts,
        toggleLike,
        sharedPlaces,
        sharePlace,
        walletDocs,
        addWalletDoc,
        removeWalletDoc,
        expenses,
        addTripExpense,
        autoGuidePending,
        setAutoGuidePending,
        resetToInitial,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error('useTravel must be used within TravelProvider');
  return ctx;
}
