/**
 * Onboarding state machine hook
 * Manages unified onboarding progress across Dashboard + Workspace
 */

import { useState, useEffect, useCallback } from 'react';

export type OnboardingState = 
  | 'not_started'
  | 'dashboard_intro'
  | 'dashboard_zones'
  | 'open_workspace_prompt'
  | 'workspace_intro'
  | 'workspace_left_nav'
  | 'workspace_editor_toolbar'
  | 'workspace_right_ai_panel'
  | 'workspace_right_tools'
  | 'quick_actions_widget'
  | 'finished';

interface OnboardingProgress {
  state: OnboardingState;
  skipped: boolean;
  completedAt?: string;
}

const STORAGE_KEY = 'vspec_onboarding_v1';

const STATE_FLOW: OnboardingState[] = [
  'not_started',
  'dashboard_intro',
  'dashboard_zones',
  'open_workspace_prompt',
  'workspace_intro',
  'workspace_left_nav',
  'workspace_editor_toolbar',
  'workspace_right_ai_panel',
  'workspace_right_tools',
  'quick_actions_widget',
  'finished'
];

export function useOnboarding() {
  const [progress, setProgress] = useState<OnboardingProgress>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return { state: 'not_started', skipped: false };
      }
    }
    return { state: 'not_started', skipped: false };
  });

  const saveProgress = useCallback((newProgress: OnboardingProgress) => {
    setProgress(newProgress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
  }, []);

  const next = useCallback(() => {
    const currentIndex = STATE_FLOW.indexOf(progress.state);
    if (currentIndex < STATE_FLOW.length - 1) {
      const nextState = STATE_FLOW[currentIndex + 1];
      saveProgress({ 
        state: nextState, 
        skipped: false,
        completedAt: nextState === 'finished' ? new Date().toISOString() : undefined
      });
    }
  }, [progress.state, saveProgress]);

  const back = useCallback(() => {
    const currentIndex = STATE_FLOW.indexOf(progress.state);
    if (currentIndex > 0) {
      const prevState = STATE_FLOW[currentIndex - 1];
      saveProgress({ state: prevState, skipped: false });
    }
  }, [progress.state, saveProgress]);

  const skip = useCallback(() => {
    saveProgress({ 
      state: 'finished', 
      skipped: true,
      completedAt: new Date().toISOString()
    });
  }, [saveProgress]);

  const reset = useCallback(() => {
    saveProgress({ state: 'not_started', skipped: false });
  }, [saveProgress]);

  const goToState = useCallback((state: OnboardingState) => {
    saveProgress({ ...progress, state });
  }, [progress, saveProgress]);

  const isActive = progress.state !== 'finished' && progress.state !== 'not_started';
  const isFinished = progress.state === 'finished';
  const currentStep = STATE_FLOW.indexOf(progress.state);
  const totalSteps = STATE_FLOW.length - 2;

  return {
    state: progress.state,
    isActive,
    isFinished,
    skipped: progress.skipped,
    currentStep: currentStep > 0 ? currentStep : 0,
    totalSteps,
    next,
    back,
    skip,
    reset,
    goToState
  };
}
