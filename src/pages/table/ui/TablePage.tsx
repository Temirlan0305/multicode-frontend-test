import { usePersonsQuery, useRemovePersonMutation } from "@/entities/person/api/person.queries"
import { PersonTable } from "@/entities/person/ui/PersonTable"
import { AddPersonModal } from "@/features/person/add/ui/AddPersonModal"
import { EditPersonModal } from '@/features/person/edit/EditPersonModal'
import { useNavigate, useSearchParams } from "react-router-dom"

const TablePage = () => {
  const { data = [], isLoading, error } = usePersonsQuery();
  const removeMut = useRemovePersonMutation();

  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate();

  const modal = sp.get("modal");
  const editId = sp.get("id");

  const isAddOpen = modal === "add";
  const isEditOpen = modal === "edit" && !!editId;

  const openAdd = () => setSp({ modal: "add" });
  const openEdit = (id: string) => setSp({ modal: "edit", id });

  const closeModal = () => navigate("/table", { replace: true });

  const onDelete = async (id: string) => {
    await removeMut.mutateAsync(id);
    if (editId === id) closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Table</h2>
            <p className="text-sm text-black">ФИО / Email / Tel</p>
          </div>

          <button
            onClick={openAdd}
            className="h-10 rounded-xl bg-black px-4 text-sm font-medium text-white hover:bg-black/90"
          >
            Добавить
          </button>
        </div>

        {isLoading && <div className="text-sm text-black">Загрузка...</div>}
        {error && <div className="text-sm text-red-600">Ошибка загрузки</div>}

        {!isLoading && !error && (
          <PersonTable
            rows={data}
            onDelete={onDelete}
            onDblClick={openEdit}
            deletingId={removeMut.variables ?? null}
            isPending={removeMut.isPending}
          />
        )}

        <AddPersonModal open={isAddOpen} onClose={closeModal} />
       <EditPersonModal open={isEditOpen} personId={editId} onClose={closeModal} />
      </div>
    </div>
  );
}


export { TablePage }
