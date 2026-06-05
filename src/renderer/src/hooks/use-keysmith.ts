import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ResetFidoInput,
  UpdateInterfaceStateInput,
} from "../../../shared/types";
import { useAppPreferences } from "./use-app-preferences";

export function useDeviceOverview() {
  const { selectedSerial } = useAppPreferences();

  return useQuery({
    queryKey: ["device-overview", selectedSerial],
    queryFn: () => window.keysmith.devices.getOverview(selectedSerial),
  });
}

export function useDevices() {
  return useQuery({
    queryKey: ["devices"],
    queryFn: () => window.keysmith.devices.list(),
  });
}

export function useActivity() {
  return useQuery({
    queryKey: ["activity"],
    queryFn: () => window.keysmith.activity.list(),
  });
}

export function useClearActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => window.keysmith.activity.clear(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["activity"] }),
  });
}

export function useRefreshDeviceState() {
  const queryClient = useQueryClient();
  const { selectedSerial } = useAppPreferences();

  return async () => {
    const overview = await queryClient.fetchQuery({
      queryKey: ["device-overview", selectedSerial],
      queryFn: () => window.keysmith.devices.getOverview(selectedSerial),
    });

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["devices"] }),
      queryClient.invalidateQueries({ queryKey: ["fido-credentials"] }),
      queryClient.invalidateQueries({ queryKey: ["interface-state"] }),
      queryClient.invalidateQueries({ queryKey: ["activity"] }),
    ]);

    return overview;
  };
}

export function useResetFido() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ResetFidoInput) => window.keysmith.fido.reset(input),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["device-overview"] }),
        queryClient.invalidateQueries({ queryKey: ["fido-credentials"] }),
        queryClient.invalidateQueries({ queryKey: ["activity"] }),
      ]),
  });
}

export function useInterfaceState(serial?: string) {
  return useQuery({
    queryKey: ["interface-state", serial],
    queryFn: () => window.keysmith.interfaces.getState(serial),
    enabled: Boolean(serial),
  });
}

export function useUpdateInterfaceState() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateInterfaceStateInput) =>
      window.keysmith.interfaces.updateState(input),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["device-overview"] }),
        queryClient.invalidateQueries({ queryKey: ["interface-state"] }),
        queryClient.invalidateQueries({ queryKey: ["activity"] }),
      ]),
  });
}
