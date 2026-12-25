import { useState, type FormEvent } from "react";
import "../index.css";

import logo from "../logo.svg";
import reactLogo from "../react.svg";
import { useGetUsers } from "./hooks/use-get-users";
import { usePostUser } from "./hooks/use-post-user";

export function App() {
	const { users, loading, error, refetch } = useGetUsers();
	const { postUser, submitting } = usePostUser();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [formError, setFormError] = useState<string | null>(null);

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setFormError(null);

		const trimmedName = name.trim();
		const trimmedEmail = email.trim();
		if (!trimmedName || !trimmedEmail) {
			setFormError("Name and email are required.");
			return;
		}

		try {
			await postUser(trimmedName, trimmedEmail);
			setName("");
			setEmail("");
			await refetch();
		} catch (error) {
			setFormError(
				error instanceof Error ? error.message : "Failed to create user",
			);
		}
	}

	return (
		<div className="max-w-7xl mx-auto p-8 text-center relative z-10">
			<div className="flex justify-center items-center gap-8 mb-8">
				<img
					src={logo}
					alt="Bun Logo"
					className="h-24 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa] scale-120"
				/>
				<img
					src={reactLogo}
					alt="React Logo"
					className="h-24 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#61dafbaa] animate-[spin_20s_linear_infinite]"
				/>
			</div>

			<h1 className="text-5xl font-bold my-4 leading-tight">Create New User</h1>
			<form onSubmit={submit} className="flex flex-col items-center gap-2">
				<input
					type="text"
					placeholder="Name"
					value={name}
					onChange={(event) => setName(event.target.value)}
				/>
				<input
					type="email"
					placeholder="Email"
					value={email}
					onChange={(event) => setEmail(event.target.value)}
				/>
				<button type="submit" disabled={submitting}>
					{submitting ? "Creating..." : "Create"}
				</button>
				{formError && (
					<p role="alert" className="text-red-400">
						{formError}
					</p>
				)}
			</form>

			<h1 className="text-5xl font-bold my-4 leading-tight">List of Users</h1>
			{loading ? (
				<p>Loading users...</p>
			) : error ? (
				<div role="alert" className="flex flex-col items-center gap-2">
					<p className="text-red-400">{error}</p>
					<button type="button" onClick={() => void refetch()}>
						Retry
					</button>
				</div>
			) : users.length > 0 ? (
				users.map((user) => (
					<div key={user.id}>
						{user.name} ({user.email})
					</div>
				))
			) : (
				<p>No users found</p>
			)}
		</div>
	);
}

export default App;
