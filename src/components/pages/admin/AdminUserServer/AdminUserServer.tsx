import styles from "./AdminUserServer.module.scss";
import { PropsAdminUserServer } from "./interfaces";

async function AdminUserServer({}: PropsAdminUserServer) {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users: User[] = await response.json();

    return (
        <ul className={styles.userList}>
            <h1 className={styles.title}>Danh sách người dùng Server</h1>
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

export default AdminUserServer;

type User = {
    id: string;
    name: string;
    username: string;
    email: string;
    phone: string;
};
