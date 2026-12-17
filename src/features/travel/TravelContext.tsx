import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_WIZARD_DATA } from '../../data/mockData';
import {
  expenseService,
  INITIAL_TRIP_EXPENSES,
  INITIAL_WALLET_DOCS,
  tripService,
  walletService,
  type TravelDoc,
  type TripExpense,
} from '../../services';
import type { TripWizardData } from '../../types/travel';
import { INITIAL_PLAN } from './fixtures';
import type { ActivePlan } from './model';

interface TravelContextType {
  plan: ActivePlan;
  setPlan: (plan: ActivePlan) => void;
  wizardData: TripWizardData;
  setWizardData: React.Dispatch<React.SetStateAction<TripWizardData>>;
  userName: string;
  setUserName: (name: string) => void;
  preferences: {
    travelStyle: string;
    timeOfDay: string[];
    interests: string[];
    priorities: string[];
  };
  trips: ActivePlan[];
  walletDocs: TravelDoc[];
  addWalletDoc: (doc: Omit<TravelDoc, 'id'>) => Promise<void>;
  removeWalletDoc: (id: string) => Promise<void>;
  expenses: TripExpense[];
  addTripExpense: (expense: Omit<TripExpense, 'id'>) => Promise<void>;
  resetToInitial: () => void;
}

const TravelContext = createContext<TravelContextType | null>(null);

export function TravelProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlanState] = useState<ActivePlan>(INITIAL_PLAN);
  const [wizardData, setWizardData] = useState<TripWizardData>(INITIAL_WIZARD_DATA);
  const [userName, setUserName] = useState<string>('Hoàng Nam');
  const [walletDocs, setWalletDocs] = useState<TravelDoc[]>(INITIAL_WALLET_DOCS);
  const [expenses, setExpenses] = useState<TripExpense[]>(INITIAL_TRIP_EXPENSES);
  const [preferences] = useState({
    travelStyle: 'Thong thả & Thư giãn',
    timeOfDay: ['Buổi sáng', 'Buổi tối'],
    interests: ['Cà phê & Ẩm thực', 'Biển đảo', 'Chụp ảnh'],
    priorities: ['Lịch trình hợp lý', 'Địa điểm check-in hot'],
  });
  const trips = [plan];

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

  const setPlan = (newPlan: ActivePlan) => {
    setPlanState(newPlan);
    tripService.saveActiveTrip(newPlan).catch(() => {});
  };

  const handleSetUserName = (name: string) => {
    setUserName(name);
    AsyncStorage.setItem('travaiy-user', name).catch(() => {});
  };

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
    setPlan(INITIAL_PLAN);
    setWizardData(INITIAL_WIZARD_DATA);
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
        trips,
        walletDocs,
        addWalletDoc,
        removeWalletDoc,
        expenses,
        addTripExpense,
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
