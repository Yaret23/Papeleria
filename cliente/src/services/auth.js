const API = import.meta.env.VITE_API_URL;

export async function login(email, password) {

    const response = await fetch(
        `${API}/login.php`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }
    );

    return await response.json();
}

export async function register(name, email, password) {

    const response = await fetch(
        `${API}/register.php`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        }
    );

    return await response.json();
}