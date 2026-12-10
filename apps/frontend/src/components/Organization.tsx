import { Show } from "@clerk/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { SignInPrompt } from "./SignInPrompt";
import { organizationRepo } from "../repositories/organizationRepo";
import { AddRoleForm } from "./AddRoleForm";

export function Organization() {
  const queryClient = useQueryClient();

  const {
    data: roles = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["roles"],
    queryFn: () => organizationRepo.getRoles(),
  });

  function refreshRoles() {
    void queryClient.invalidateQueries({
      queryKey: ["roles"],
    });
  }

  return (
    <main className="organization">
      <h2>Organization</h2>

      {isPending && <p>Loading organization roles...</p>}

      {isError && (
        <p role="alert">
          Unable to load organization roles.
        </p>
      )}

      <div className="organization-list">
        {roles.map((person) => (
          <div
            className="organization-row"
            key={person.role}
          >
            <span>
              {person.firstName} {person.lastName}
            </span>

            <span>{person.role}</span>
          </div>
        ))}
      </div>

      <Show when="signed-in">
        <AddRoleForm onAddRole={refreshRoles} />
      </Show>

      <Show when="signed-out">
        <SignInPrompt />
      </Show>
    </main>
  );
}
