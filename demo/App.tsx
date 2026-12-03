import { CRM } from "@/components/atomic-crm/root/CRM";
import { englishI18nProvider } from "@/components/atomic-crm/providers/commons/i18nProvider";
import {
  authProvider,
  dataProvider,
} from "@/components/atomic-crm/providers/fakerest";
import { memoryStore } from "ra-core";
import { createHashRouter, RouterProvider } from "react-router";

const store = memoryStore();

const Crm = () => (
  <CRM
    dataProvider={dataProvider}
    authProvider={authProvider}
    i18nProvider={englishI18nProvider}
    store={store}
    title="Brightline CRM"
  />
);

// A hash data router: GitHub Pages has no server-side rewrites, so hash URLs
// keep inner pages refreshable, and the data router is required by
// <ScrollRestoration> in the mobile layout.
const router = createHashRouter([{ path: "/*", element: <Crm /> }]);

const App = () => <RouterProvider router={router} />;

export default App;
