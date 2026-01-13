import { useCreatePersonMutation } from "@/entities/person/api/person.queries"
import type { PersonFormValues } from "@/entities/person/model/schema"
import { PersonForm } from "@/entities/person/ui/PersonForm"
import { Modal } from "@/shared/Modal/Modal"

const AddPersonModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const createMut = useCreatePersonMutation();

  const submit = async (values: PersonFormValues) => {
    await createMut.mutateAsync(values);
    onClose();
  };

  return (
    <Modal open={open} title="Добавить запись" onClose={onClose}>
      <PersonForm onSubmit={submit} submitting={createMut.isPending} />
      {createMut.error && <div style={{ color: "crimson" }}>Ошибка: {(createMut.error as Error).message}</div>}
    </Modal>
  );
}

export { AddPersonModal }
