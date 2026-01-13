import { usePersonQuery, useUpdatePersonMutation } from "@/entities/person/api/person.queries"
import type { PersonFormValues } from "@/entities/person/model/schema"
import { PersonForm } from "@/entities/person/ui/PersonForm"
import { Modal } from "@/shared/Modal/Modal"

const EditPersonModal = ({
  open,
  personId,
  onClose,
}: {
  open: boolean;
  personId: string | null;
  onClose: () => void;
}) =>{
  const { data, isLoading } = usePersonQuery(personId ?? undefined);
  const updateMut = useUpdatePersonMutation();

  const submit = async (values: PersonFormValues) => {
    if (!personId) return;
    await updateMut.mutateAsync({ id: personId, payload: values });
    onClose();
  };

  return (
    <Modal open={open} title="Просмотр / редактирование" onClose={onClose}>
      {isLoading && <div>Загрузка...</div>}
      {!isLoading && !data && <div>Запись не найдена</div>}

      {data && (
        <>
          {/* “Развернутое отображение” */}
          <div style={{ marginBottom: 12, padding: 12, background: "#f6f6f6", borderRadius: 8 }}>
            <div><b>ID:</b> {data.id}</div>
            <div><b>ФИО:</b> {data.fullName}</div>
            <div><b>Email:</b> {data.email}</div>
            <div><b>Tel:</b> {data.tel}</div>
          </div>

          <PersonForm
            defaultValues={{ fullName: data.fullName, email: data.email, tel: data.tel }}
            onSubmit={submit}
            submitting={updateMut.isPending}
          />

          {updateMut.error && <div style={{ color: "crimson" }}>Ошибка: {(updateMut.error as Error).message}</div>}
        </>
      )}
    </Modal>
  );
}

export { EditPersonModal }
