import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { validMcat } from '../utils/admissions';
import { mergeProfile, importBackup } from '../utils/profileDefaults';

export const useProfileStore = create(
  persist(
    (set) => ({
      profile: mergeProfile(),
      scenario: null,
      setScenario: (score) => {
        if (score === null || validMcat(score)) set({ scenario: score });
      },

      updateProfile: (updates) =>
        set((state) => ({ profile: mergeProfile({ ...state.profile, ...updates }, true) })),

      updateActivity: (activityId, value) =>
        set((state) => ({
          profile: mergeProfile({
            ...state.profile,
            activities: { ...state.profile.activities, [activityId]: value },
            verifiedActivities: { ...state.profile.verifiedActivities, [activityId]: false },
          }, true),
        })),

      toggleSchoolShortlist: (schoolId) =>
        set((state) => {
          const current = state.profile.schoolShortlist ?? [];
          const exists = current.includes(schoolId);
          return {
            profile: {
              ...state.profile,
              schoolShortlist: exists
                ? current.filter((id) => id !== schoolId)
                : [...current, schoolId],
            },
          };
        }),

      clearSchoolShortlist: () =>
        set((state) => ({
          profile: { ...state.profile, schoolShortlist: [] },
        })),

      toggleTaskStatus: (taskId) =>
        set((state) => {
          const current = state.profile.taskStatus ?? {};
          return {
            profile: {
              ...state.profile,
              taskStatus: {
                ...current,
                [taskId]: !current[taskId],
              },
            },
          };
        }),

      // Load a full exported profile object
      importProfile: (data) =>
        set(() => ({
          profile: importBackup(data), scenario: null,
        })),

      resetToDefault: () => set({ profile: mergeProfile(), scenario: null }),
    }),
    {
      name: 'jolene-predictor-v2',
      merge: (saved, current) => ({ ...current, profile: mergeProfile(saved?.profile), scenario: validMcat(saved?.scenario) ? saved.scenario : null }),
      partialize: (state) => ({
        profile: state.profile,
        scenario: state.scenario,
      }),
    }
  )
);
