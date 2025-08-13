"use client";

import { useEffect, useState } from "react";
import styles from "./AdminUserClient.module.scss";
import { PropsAdminUserClient } from "./interfaces";
import { memo } from "react";

type User = {
    id: string;
    name: string;
    username: string;
    email: string;
    phone: string;
};

function AdminUserClient({}: PropsAdminUserClient) {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchUsers() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                const data: User[] = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "An unknown error occurred");
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <ul className={styles.userList}>
            <h1 className={styles.title}>Danh sách người dùng Client</h1>
            {users.map((user) => (
                <li key={user.id} className={styles.userCard}>
                    <h2 className={styles.userName}>{user.name}</h2>
                    <p>
                        <strong>Username:</strong> {user.username}
                    </p>
                    <p>
                        <strong>Email:</strong> {user.email}
                    </p>
                    <p>
                        <strong>Phone:</strong> {user.phone}
                    </p>
                </li>
            ))}
        </ul>
    );
}

export default memo(AdminUserClient);
