import db from "../config/database.js";

export function findByEmail(email) {
    const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
    return stmt.get(email);
}

export function createUser(user) {
    const stmt = db.prepare(`
        INSERT INTO users
        (id, name, email, password, role)
        VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(
        user.id,
        user.name,
        user.email,
        user.password,
        user.role
    );
}