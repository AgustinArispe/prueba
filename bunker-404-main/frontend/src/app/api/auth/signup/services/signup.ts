import {ISystemAuthToken, IUserRegisterForm} from "@/app/shared-frontend/auth2/lib/definitions";
import { usersAuth } from "@/lib/data/auth";

export const registerUserAction = async (user: IUserRegisterForm) : Promise<ISystemAuthToken> => {
    // Simulate a delay for the registration process
    await new Promise(resolve => setTimeout(resolve, 1000));

    const {username, password} = user;

    // Check if the user already exists
    if (usersAuth.some(user => user.username === username)) {
        throw new Error("User already exists");
    }

    // Create a new user
    const newUser: ISystemAuthToken = {
        id: (usersAuth.length + 1).toString(),
        username,
        password,
        name: "New User",
        department: "General",
        position: "Employee"
    };

    usersAuth.push(newUser);
    return newUser;
}