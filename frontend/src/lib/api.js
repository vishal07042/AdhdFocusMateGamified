const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api';

export async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers ?? {})
        },
        ...options
    });

    if (!response.ok) {
        let message = `Request failed with status ${response.status}`;

        try {
            const payload = await response.json();
            if (payload?.error) {
                message = payload.error;
            }
        } catch {
            // Ignore non-JSON error payloads.
        }

        throw new Error(message);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}
