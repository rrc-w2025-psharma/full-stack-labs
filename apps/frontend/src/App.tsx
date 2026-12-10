import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";

import { Layout } from "./components/Layout";
import { Employees } from "./components/Employees";
import { Organization } from "./components/Organization";
import { employeeRepo } from "./repositories/employeeRepo";

function App() {
  const queryClient = useQueryClient();

  const {
    data: departments = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["departments"],
    queryFn: () => employeeRepo.getDepartments(),
  });

  function refreshEmployees() {
    void queryClient.invalidateQueries({
      queryKey: ["departments"],
    });
  }

  const employeesPage = (
    <>
      {isPending && <p>Loading employees...</p>}

      {isError && (
        <p role="alert">
          Unable to load employees from the server.
        </p>
      )}

      <Employees
        departments={departments}
        onAddEmployee={refreshEmployees}
      />
    </>
  );

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={employeesPage} />

        <Route
          path="/employees"
          element={employeesPage}
        />

        <Route
          path="/organization"
          element={<Organization />}
        />
      </Route>
    </Routes>
  );
}

export default App;
