import { TablePage } from "@/pages/table/ui/TablePage"
import { createBrowserRouter, RouterProvider as RRProvider } from "react-router-dom"

const router = createBrowserRouter([
  { path: "/", element: <TablePage /> },
  { path: "/table", element: <TablePage /> },
]);

export function RouterProvider() {
  return <RRProvider router={router} />;
}
