import { createContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../types";
import { authClient } from "../lib/auth";

interface AuthContextType {
    user: User | null
    isLoading: boolean
}

type data = {
    user: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        name: string;
        image?: string | null | undefined;
    }
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [neonUser, setNeonUser] = useState<data['user'] | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchUser = (async () => {
            try {
                const result = await authClient.getSession()

                if (result && result.data?.user) {
                    setNeonUser(result.data.user)
                } else {
                    setNeonUser(null)
                }
            } catch (error) {
                console.log(error);
                setNeonUser(null)
            } finally {
                setIsLoading(false)
            }
        })

        fetchUser()
    }, [])

    console.log(neonUser);

    return <AuthContext.Provider value={{ user: neonUser, isLoading }}>{children}</AuthContext.Provider>
}

export { AuthContext }