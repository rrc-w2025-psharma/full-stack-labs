import { SignInButton } from "@clerk/react";

export function SignInPrompt() {
    return (
        <section className="sign-in-prompt">
            <h2>Sign in required</h2>
            <p>Please sign in to add new entries.</p>
            <SignInButton mode="modal">
                <button>Sign In</button>
            </SignInButton>
        </section>
    );
}
