import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOCK_DESTINATIONS, MOCK_PLACES } from '../data/mockData';
import { INITIAL_PLAN, STAYS } from '../features/travel/fixtures';
import type { ActivePlan, Stay } from '../features/travel/model';
import { buildWizardPlan } from '../features/travel/wizardPlan';
import type { Destination, Place, TripWizardData } from '../types/travel';
import { API_CONFIG, apiRequest } from './apiClient';

const PLAN_STORAGE_KEY = 'travaiy-plan';

export const tripService = {
  async getActiveTrip(): Promise<ActivePlan> {
    if (!API_CONFIG.useMock) {
      const remote = await apiRequest<ActivePlan>('/trips/active');
      await AsyncStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(remote));
      return remote;
    }

    const saved = await AsyncStorage.getItem(PLAN_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as ActivePlan) : INITIAL_PLAN;
  },

  async saveActiveTrip(plan: ActivePlan): Promise<ActivePlan> {
    await AsyncStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
    if (!API_CONFIG.useMock) {
      return apiRequest<ActivePlan>(`/trips/${plan.id}`, {
        method: 'PUT',
        body: plan,
      });
    }
    return plan;
  },

  async generateTripPlan(wizardData: TripWizardData): Promise<ActivePlan> {
    if (!API_CONFIG.useMock) {
      const generated = await apiRequest<ActivePlan>('/trips/generate', {
        method: 'POST',
        body: wizardData,
      });
      await AsyncStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(generated));
      return generated;
    }

    const draft = buildWizardPlan(wizardData);
    await AsyncStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(draft));
    return draft;
  },

  async getDestinations(): Promise<Destination[]> {
    if (!API_CONFIG.useMock) {
      return apiRequest<Destination[]>('/destinations');
    }
    return MOCK_DESTINATIONS;
  },

  async getPlaces(): Promise<Place[]> {
    if (!API_CONFIG.useMock) {
      return apiRequest<Place[]>('/places');
    }
    return MOCK_PLACES;
  },

  async getStays(destination?: string): Promise<Stay[]> {
    if (!API_CONFIG.useMock) {
      const query = destination ? `?destination=${encodeURIComponent(destination)}` : '';
      return apiRequest<Stay[]>(`/stays${query}`);
    }
    if (!destination) return STAYS;
    const lower = destination.toLowerCase();
    const matched = STAYS.filter((s) => s.area.toLowerCase().includes(lower));
    return matched.length > 0 ? matched : STAYS;
  },
};
