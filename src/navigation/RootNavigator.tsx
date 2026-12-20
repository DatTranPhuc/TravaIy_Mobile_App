import React, { useCallback, useState } from 'react';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FloatingTabBar } from '../components/FloatingTabBar';
import { CreateTripSheet } from '../components/CreateTripSheet';
import type {
  MainTabParamList,
  RootStackParamList,
  RootStackScreenProps,
} from './types';

// Screens Exported from Feature Modules
import {
  WelcomeScreen,
  ProfileNameScreen,
  OnboardingScreen,
  LoginScreen,
  RegisterScreen,
  ForgotPasswordScreen,
  HomeScreen,
  ExploreScreen,
  TripsScreen,
  ProfileScreen,
  WizardDestinationScreen,
  WizardPlacesScreen,
  WizardDatesScreen,
  WizardCompanionsScreen,
  WizardBudgetScreen,
  WizardStayScreen,
  WizardPreferencesScreen,
  WizardSummaryScreen,
  AIGeneratingScreen,
  AIItineraryProposalScreen,
  TripOverviewScreen,
  TodayScheduleScreen,
  DayItineraryScreen,
  ItineraryEditScreen,
  AdaptiveScheduleScreen,
  TripPreparationScreen,
  PackingListScreen,
  SearchFilterScreen,
  PlaceDetailScreen,
  MapViewScreen,
  WishlistScreen,
  StaysScreen,
  StayDetailScreen,
  GroupSpaceScreen,
  GroupChatScreen,
  GroupPollScreen,
  GroupLocationScreen,
  GroupExpenseSplitScreen,
  TripExpensesScreen,
  AddExpenseScreen,
  CommunityFeedScreen,
  CreatePostScreen,
  JournalAlbumScreen,
  PhotoboothScreen,
  CreateRecapScreen,
  TripRecapFinalScreen,
  TravelWalletScreen,
  AddTravelDocumentScreen,
  TravelDocumentDetailScreen,
  TripSubscriptionScreen,
} from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs({ navigation }: RootStackScreenProps<'MainTabs'>) {
  const [createSheetVisible, setCreateSheetVisible] = useState(false);

  const renderTabBar = useCallback(
    (props: BottomTabBarProps) => (
      <FloatingTabBar
        {...props}
        onOpenCreate={() => setCreateSheetVisible(true)}
      />
    ),
    []
  );

  return (
    <>
      <Tab.Navigator
        tabBar={renderTabBar}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen name="HomeTab" component={HomeScreen} />
        <Tab.Screen name="ExploreTab" component={ExploreScreen} />
        <Tab.Screen name="TripsTab" component={TripsScreen} />
        <Tab.Screen name="ProfileTab" component={ProfileScreen} />
      </Tab.Navigator>

      <CreateTripSheet
        visible={createSheetVisible}
        onClose={() => setCreateSheetVisible(false)}
        onNavigate={(screen) => navigation.navigate(screen)}
      />
    </>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* Onboarding, Auth & Welcome */}
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="ProfileName" component={ProfileNameScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />

      {/* Trip Wizard Flow */}
      <Stack.Screen name="WizardDestination" component={WizardDestinationScreen} />
      <Stack.Screen name="WizardPlaces" component={WizardPlacesScreen} />
      <Stack.Screen name="WizardDates" component={WizardDatesScreen} />
      <Stack.Screen name="WizardCompanions" component={WizardCompanionsScreen} />
      <Stack.Screen name="WizardBudget" component={WizardBudgetScreen} />
      <Stack.Screen name="WizardStay" component={WizardStayScreen} />
      <Stack.Screen name="WizardPreferences" component={WizardPreferencesScreen} />
      <Stack.Screen name="WizardSummary" component={WizardSummaryScreen} />
      <Stack.Screen name="AIGenerating" component={AIGeneratingScreen} />
      <Stack.Screen name="AIItineraryProposal" component={AIItineraryProposalScreen} />
      <Stack.Screen name="TripOverview" component={TripOverviewScreen} />

      {/* Daily Schedule & Details */}
      <Stack.Screen name="TodaySchedule" component={TodayScheduleScreen} />
      <Stack.Screen name="DayItinerary" component={DayItineraryScreen} />
      <Stack.Screen name="ItineraryEdit" component={ItineraryEditScreen} />
      <Stack.Screen name="TripPreparation" component={TripPreparationScreen} />
      <Stack.Screen name="PackingList" component={PackingListScreen} />
      <Stack.Screen name="AdaptiveSchedule" component={AdaptiveScheduleScreen} />

      {/* Explore, Places, Search & Wishlist */}
      <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} />
      <Stack.Screen name="MapView" component={MapViewScreen} />
      <Stack.Screen name="SearchFilter" component={SearchFilterScreen} />
      <Stack.Screen name="Wishlist" component={WishlistScreen} />
      <Stack.Screen name="Stays" component={StaysScreen} />
      <Stack.Screen name="StayDetail" component={StayDetailScreen} />

      {/* Group Space & Social */}
      <Stack.Screen name="GroupSpace" component={GroupSpaceScreen} />
      <Stack.Screen name="GroupChat" component={GroupChatScreen} />
      <Stack.Screen name="GroupPoll" component={GroupPollScreen} />
      <Stack.Screen name="GroupLocation" component={GroupLocationScreen} />
      <Stack.Screen name="GroupExpenseSplit" component={GroupExpenseSplitScreen} />
      <Stack.Screen name="TripExpenses" component={TripExpensesScreen} />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} />

      {/* Community & Post Creation */}
      <Stack.Screen name="CommunityFeed" component={CommunityFeedScreen} />
      <Stack.Screen name="CreatePost" component={CreatePostScreen} />

      {/* Photos, Recaps & Photobooth */}
      <Stack.Screen name="Photobooth" component={PhotoboothScreen} />
      <Stack.Screen name="JournalAlbum" component={JournalAlbumScreen} />
      <Stack.Screen name="CreateRecap" component={CreateRecapScreen} />
      <Stack.Screen name="TripRecapFinal" component={TripRecapFinalScreen} />

      {/* Wallet, Documents & Subscription */}
      <Stack.Screen name="TravelWallet" component={TravelWalletScreen} />
      <Stack.Screen name="AddTravelDocument" component={AddTravelDocumentScreen} />
      <Stack.Screen name="TravelDocumentDetail" component={TravelDocumentDetailScreen} />
      <Stack.Screen name="TripSubscription" component={TripSubscriptionScreen} />
    </Stack.Navigator>
  );
}
