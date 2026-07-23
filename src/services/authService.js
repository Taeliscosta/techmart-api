import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";
import * as userRepository from "../repositories/userRepository.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export async function register(data) {

    const exists = userRepository.findByEmail(data.email);

    if (exists) {
        throw new Error("E-mail já cadastrado.");
    }

    const hash = await bcrypt.hash(data.password, 10);

    const user = {
        id: uuid(),
        name: data.name,
        email: data.email,
        password: hash,
        role: data.role
    };

    userRepository.createUser(user);

    return {
        message: "Usuário cadastrado com sucesso."
    };
}

export async function login(data) {

    const user = userRepository.findByEmail(data.email);

    if (!user) {
        throw new Error("E-mail ou senha inválidos.");
    }

    const passwordMatch = await bcrypt.compare(
        data.password,
        user.password
    );

    if (!passwordMatch) {
        throw new Error("E-mail ou senha inválidos.");
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    return {
        token
    };
}