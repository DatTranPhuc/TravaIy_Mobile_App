import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import type { Place } from '../types/travel';

export type MainTabParamList = {
  HomeTab: undefined;
  ExploreTab: undefined;
  TripsTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  // Onboarding & Auth
  Welcome: undefined;
  ProfileName: { fromProfile?: boolean } | undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;

  // Trip Wizard Flow
  WizardDestination: undefined;
  WizardPlaces: undefined;
  WizardDates: undefined;
  WizardCompanions: undefined;
  WizardBudget: undefined;
  WizardStay: undefined;
  WizardPreferences: undefined;
  WizardSummary: undefined;
  AIGenerating: undefined;
  AIItineraryProposal: undefined;
  TripOverview: undefined;

  // Daily Schedule & Preparation
  TodaySchedule: undefined;
  DayItinerary: { dayNumber?: number } | undefined;
  ItineraryEdit: { dayNumber?: number } | undefined;
  TripPreparation: undefined;
  PackingList: undefined;
  AdaptiveSchedule: undefined;

  // Explore, Places & Stays
  PlaceDetail: { place?: Place; placeId?: string } | undefined;
  MapView: { fromWorkspace?: boolean } | undefined;
  SearchFilter: undefined;
  Wishlist: undefined;
  Stays: undefined;
  StayDetail: { stayId?: string } | undefined;

  // Group Collaboration & Expenses
  GroupSpace: undefined;
  GroupChat: undefined;
  GroupPoll: undefined;
  GroupLocation: undefined;
  GroupExpenseSplit: undefined;
  TripExpenses: undefined;
  AddExpense: undefined;

  // Community & Memories
  CommunityFeed: undefined;
  CreatePost: undefined;
  Photobooth: undefined;
  JournalAlbum: undefined;
  CreateRecap: undefined;
  TripRecapFinal: undefined;

  // Wallet & Subscription
  TravelWallet: undefined;
  AddTravelDocument: undefined;
  TravelDocumentDetail: { docId?: string } | undefined;
  TripSubscription: undefined;
};

export type AppNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;
