import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type { PersonFormValues } from "../model/schema"
import { personApi } from "./person.api"

export const personKeys = {
  all: ["persons"] as const,
  list: () => [...personKeys.all, "list"] as const,
  detail: (id: string) => [...personKeys.all, "detail", id] as const,
};

export function usePersonsQuery() {
  return useQuery({
    queryKey: personKeys.list(),
    queryFn: personApi.list,
  });
}

export function usePersonQuery(id?: string) {
  return useQuery({
    queryKey: id ? personKeys.detail(id) : ["persons", "detail", "empty"],
    queryFn: () => personApi.getById(id as string),
    enabled: Boolean(id),
  });
}

export function useCreatePersonMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: PersonFormValues) => personApi.create(payload),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: personKeys.list() });
    },
  });
}

export function useUpdatePersonMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: PersonFormValues }) =>
      personApi.update(id, payload),
    onSuccess: async (_, vars) => {
      await qc.invalidateQueries({ queryKey: personKeys.list() });
      await qc.invalidateQueries({ queryKey: personKeys.detail(vars.id) });
    },
  });
}

export function useRemovePersonMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => personApi.remove(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: personKeys.list() });
    },
  });
}
