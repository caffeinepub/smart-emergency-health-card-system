import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Patient, Hospital, HealthTip, Reminder, UserProfile, UserRole, Allergy, EmergencyContact } from '../backend';
import { useInternetIdentity } from './useInternetIdentity';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['callerUserRole'],
    queryFn: async () => {
      if (!actor) return 'guest' as UserRole;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterPatient() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      mobile: string;
      email: string;
      profession: string;
      medicalInsurance: boolean;
      bloodGroup: string;
      medicalCondition: string;
      allergies: Allergy[] | null;
      address: string;
      emergencyContact: EmergencyContact;
      neighbours: EmergencyContact[];
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.registerPatient(
        data.name,
        data.mobile,
        data.email,
        data.profession,
        data.medicalInsurance,
        data.bloodGroup,
        data.medicalCondition,
        data.allergies,
        data.address,
        data.emergencyContact,
        data.neighbours
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['healthCard'] });
      queryClient.invalidateQueries({ queryKey: ['allPatients'] });
    },
  });
}

export function useGetHospitals() {
  const { actor, isFetching } = useActor();

  return useQuery<Hospital[]>({
    queryKey: ['hospitals'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHospitals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetHealthTips() {
  const { actor, isFetching } = useActor();

  return useQuery<HealthTip[]>({
    queryKey: ['healthTips'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHealthTips();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetReminders() {
  const { actor, isFetching } = useActor();

  return useQuery<Reminder[]>({
    queryKey: ['reminders'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReminders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetReminder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; text: string; time: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setReminder(data.id, data.text, data.time);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
    },
  });
}

export function useGetHealthCard() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<Patient | null>({
    queryKey: ['healthCard'],
    queryFn: async () => {
      if (!actor || !identity) return null;
      return actor.getHealthCard(identity.getPrincipal());
    },
    enabled: !!actor && !!identity && !isFetching,
  });
}

export function useSendEmergencyAlert() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (location: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.sendEmergencyAlerts(location);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['emergencyAlertLogs'] });
    },
  });
}

export function useGetAllPatients() {
  const { actor, isFetching } = useActor();

  return useQuery<Patient[]>({
    queryKey: ['allPatients'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPatients();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetEmergencyAlertLogs() {
  const { actor, isFetching } = useActor();

  return useQuery<[string, string][]>({
    queryKey: ['emergencyAlertLogs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEmergencyAlertLogs();
    },
    enabled: !!actor && !isFetching,
  });
}
