import type { TripWizardData } from '../../types/travel';
import { isoDate } from './model';
import { wizardDateError } from './wizardPlan';

export type PlanningMode = 'ai' | 'manual';
export type AccessPurpose = 'create' | 'upgrade';
export type ConfirmedWizardAccess = {
  tripId: string;
  mode: PlanningMode;
  tier: 'free' | 'solo' | 'group';
};

export function requiredWizardStep(data: TripWizardData): string | null {
  if (!data.destination.trim()) return 'WizardDestination';
  if (
    !Number.isFinite(Date.parse(isoDate(data.startDate))) ||
    !Number.isFinite(Date.parse(isoDate(data.endDate))) ||
    wizardDateError(data) ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.departureTime) ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.returnTime)
  ) {
    return 'WizardDates';
  }
  if (!['solo', 'group'].includes(data.companionType) || (data.companionType === 'group' && data.companionCount < 2)) {
    return 'WizardCompanions';
  }
  if (!Number.isFinite(data.budgetAmount) || data.budgetAmount <= 0) {
    return 'WizardBudget';
  }
  return null;
}

export function destinationAfterAccess(mode: PlanningMode, purpose: AccessPurpose) {
  return purpose === 'upgrade' ? 'Subscription' : mode === 'manual' ? 'ManualPlan' : 'AIGenerating';
}

export function manualEditorRedirect(
  data: TripWizardData,
  tripId: string,
  confirmed: ConfirmedWizardAccess | null
): string | null {
  const required = requiredWizardStep(data);
  if (required) return required;
  if (data.planningMode !== 'manual') return 'WizardSummary';
  if (
    !confirmed ||
    confirmed.tripId !== tripId ||
    confirmed.mode !== 'manual' ||
    (confirmed.tier !== 'free' && confirmed.tier !== data.companionType)
  ) {
    return 'WizardSubscription';
  }
  return null;
}
