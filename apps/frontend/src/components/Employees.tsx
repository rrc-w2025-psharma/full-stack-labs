import type { Department } from "../types/Employee";
import { EmployeeDirectory } from "./EmployeeDirectory";
import { AddEmployeeForm } from "./AddEmployeeForm";
import { Show } from "@clerk/react";
import { SignInPrompt } from "./SignInPrompt";

interface EmployeesProps {
    departments: Department[];
    onAddEmployee: () => void;
}

export function Employees({
    departments,
    onAddEmployee,
}: EmployeesProps) {
    return (
        <>
            <EmployeeDirectory departments={departments} />

            <Show when="signed-in">
                <AddEmployeeForm
                    departments={departments}
                    onAddEmployee={onAddEmployee}
                />
            </Show>

            <Show when="signed-out">
                <SignInPrompt />
            </Show>
        </>
    );
}
