import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mergeProfile } from '../utils/profileDefaults';

export const useProfileStore = create(
  persist(
    (set) => ({
      profile: mergeProfile(),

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
      }),
    }
  )
);
