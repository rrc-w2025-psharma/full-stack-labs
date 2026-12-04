import { NavLink, Outlet } from "react-router-dom";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout() {
    return (
        <>
            <Header />

            <nav>
                <NavLink to="/employees">Employees</NavLink>
                {" | "}
                <NavLink to="/organization">Organization</NavLink>
                {" | "}

                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button>Sign In</button>
                    </SignInButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </nav>

            <Outlet />

            <Footer />
        </>
    );
}
