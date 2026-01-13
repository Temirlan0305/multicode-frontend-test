import type { Person } from "../model/types"

const PersonTable = ({
  rows,
  onDelete,
  onDblClick,
  deletingId,
  isPending
}: {
  rows: Person[];
  onDelete: (id: string) => void;
  onDblClick: (id: string) => void;
  deletingId?: string | null;
  isPending: boolean
}) =>{
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <table className="w-full border-collapse">
        <thead className="bg-gray-50">
          <tr className="text-left text-sm text-black">
            <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50"><p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">ФИО</p></th>
            <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50"><p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">Email</p></th>
            <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50"><p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">Tel</p></th>
            <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50"/>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {rows.map((r) => (
            <tr
              key={r.id}
              onClick={(e) =>{ 
                e.stopPropagation();
                onDblClick(r.id)
              }}
              className="cursor-pointer hover:bg-gray-50"
            >
              <td className="px-4 py-3" >{r.fullName}</td>
              <td className="px-4 py-3">{r.email}</td>
              <td className="px-4 py-3">{r.tel}</td>
              <td className="px-4 py-3 text-right">
                <button
                  disabled={isPending && deletingId === r.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(r.id);
                  }}
                  className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  {isPending &&deletingId === r.id ? "Удаляем..." : "Удалить"}
                </button>
              </td>
            </tr>
          ))}

          {rows.length === 0 && (
            <tr>
              <td className="px-4 py-6 text-center text-sm text-gray-500" colSpan={4}>
                Нет данных
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}


export { PersonTable }
