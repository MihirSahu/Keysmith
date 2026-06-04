import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { DeleteFidoCredentialInput, ResetFidoInput } from "../../../shared/types";

export function useDeviceOverview() {
  return useQuery({
    queryKey: ["device-overview"],
    queryFn: () => window.keysmith.devices.getOverview(),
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

  return async () => {
    const overview = await queryClient.fetchQuery({
      queryKey: ["device-overview"],
      queryFn: () => window.keysmith.devices.getOverview(),
    });

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["fido-credentials"] }),
      queryClient.invalidateQueries({ queryKey: ["interface-state"] }),
      queryClient.invalidateQueries({ queryKey: ["activity"] }),
    ]);

    return overview;
  };
}

export function useFidoCredentials(serial?: string) {
  return useQuery({
    queryKey: ["fido-credentials", serial],
    queryFn: () => window.keysmith.fido.listCredentials(serial),
    enabled: Boolean(serial),
  });
}

export function useDeleteFidoCredential() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: DeleteFidoCredentialInput) =>
      window.keysmith.fido.deleteCredential(input),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["fido-credentials"] }),
        queryClient.invalidateQueries({ queryKey: ["activity"] }),
      ]),
  });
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
