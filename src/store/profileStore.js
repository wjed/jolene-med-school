import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createProfileSnapshot, mergeProfile } from '../utils/profileDefaults';

export const useProfileStore = create(
  persist(
    (set) => ({
      profile: mergeProfile(),
      // History: array of { date, score, gpa, mcat, clinical, research, teaching }
      history: [],

      updateProfile: (updates) =>
        set((state) => ({ profile: { ...state.profile, ...updates } })),

      updateActivity: (activityId, value) =>
        set((state) => ({
          profile: {
            ...state.profile,
            activities: { ...state.profile.activities, [activityId]: Number(value) },
          },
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

      // Call this whenever a meaningful save happens (from ProfileEditor)
      saveSnapshot: (score) =>
        set((state) => {
          const entry = createProfileSnapshot(state.profile, score);
          // Dedupe: skip if score and key stats are identical to last entry
          const last = state.history[state.history.length - 1];
          if (last && last.score === entry.score && last.gpa === entry.gpa && last.mcat === entry.mcat) {
            return {};
          }
          return { history: [...state.history.slice(-99), entry] };
        }),

      // Load a full exported profile object
      importProfile: (data) =>
        set(() => ({
          profile: mergeProfile(data),
        })),

      resetToDefault: () => set({ profile: mergeProfile() }),
    }),
    {
      name: 'jolene-predictor-v2',
      partialize: (state) => ({
        profile: state.profile,
        history: state.history,
      }),
    }
  )
);
