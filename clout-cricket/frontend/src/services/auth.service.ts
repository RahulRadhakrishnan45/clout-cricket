const API_URL = import.meta.env.VITE_API_URL;

interface LoginCredentials {
    username: string;
    password: string;
}

interface LoginResponse {
    success: boolean;
    message: string;
    accessToken: string;
    refreshToken: string;
}

export const adminLogin = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {

    const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
};