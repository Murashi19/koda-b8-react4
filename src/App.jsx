import React from "react";
import { filterUsers } from "./lib/filter";

/**
 *
 * @returns {users}
 */

function useData() {
	const [users, setUsers] = React.useState([]);

	React.useEffect(() => {
		async function getData() {
			try {
				const response = await fetch("https://jsonplaceholder.typicode.com/users");

				if (!response.ok) {
					throw new Error("Gagal mengambil data");
				}

				const data = await response.json();
				setUsers(data);
			} catch (error) {
				console.error(error);
			}
		}

		getData();
	}, []);

	return users;
}

/**
 *
 * @param {string} name
 * @param {string} email
 * @param {string} address
 * @returns {JSX.Element}
 */
function UserGrid({ name, email, address }) {
	return (
		<div className='border border-gray-500 rounded-lg p-4 shadow'>
			<div className='font-bold text-lg'>{name}</div>
			<div>{email}</div>
			<div>{address.city}</div>
		</div>
	);
}

function App() {
	const users = useData();
	const [search, setSearch] = React.useState("");

	function searchPerson(e) {
		e.preventDefault();
		const form = new FormData(e.target);
		const data = Object.fromEntries(form);

		setSearch(data.search);
	}
	const filteredUsers = filterUsers(users, search);

	return (
		<div>
			<header className='h-14 shadow-md flex justify-center items-center'>
				<h1 className='text-2xl font-bold'>Contact List</h1>
			</header>

			<form
				onSubmit={searchPerson}
				className='p-10'>
				<input
					type='text'
					placeholder='Cari user...'
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className='w-full border outline-none rounded-md p-2 mb-6'
				/>

				<div className='grid grid-cols-4 gap-4'>
					{filteredUsers.map((user) => (
						<UserGrid
							key={user.id}
							{...user}
						/>
					))}
				</div>
			</form>
		</div>
	);
}

export default App;
