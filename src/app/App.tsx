import { QueryProvider } from "./providers/QueryProvider"
import { RouterProvider } from "./providers/RouterProvider"

const App = ()  =>{
  return (
    <QueryProvider>
      <RouterProvider />
    </QueryProvider>
  );
}

export default App;