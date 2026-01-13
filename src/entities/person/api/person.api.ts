import { api } from "@/shared/api/axios"
import type { PersonFormValues } from "../model/schema"
import type { Person } from "../model/types"

export const personApi = {
  async list(): Promise<Person[]> {
    const { data } = await api.get<Person[]>("/persons");
    return data;
  },

  async getById(id: string): Promise<Person> {
    const { data } = await api.get<Person>(`/persons/${id}`);
    return data;
  },

  async create(payload: PersonFormValues): Promise<Person> {
    const { data } = await api.post<Person>("/persons", payload);
    return data;
  },

  async update(id: string, payload: PersonFormValues): Promise<Person> {
    const { data } = await api.put<Person>(`/persons/${id}`, payload);
    return data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/persons/${id}`);
  },
};
