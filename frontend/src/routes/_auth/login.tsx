import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { createFileRoute } from "@tanstack/react-router";
import { useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/login')({
    component: LogInPage,
})

function LogInPage() {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await login(username, password);
            navigate({ to: '/dashboard' })
        } catch (err: any) {
            console.log(err.response.data);
            setError(err?.response?.data?.message || err?.message || 'Login Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className='mx-auto max-w-md p-6'>
            <h1 className='text-2xl font-bold mb-4'>Log In</h1>
            <form className="space-y-4"
                onSubmit={handleSubmit}
            >
                <div>
                    <label className='block text-sm font-medium mb-1'>Username</label>
                    <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className='w-full rounded border px-3 py-2'
                        placeholder="username"
                    />
                </div>
                <div>
                    <label className='block text-sm font-medium mb-1'>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className='w-full rounded border px-3 py-2'
                        placeholder="••••••••"
                        required
                    />
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className='w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60'
                >
                    {loading ? 'Logging up...' : 'Log In'}
                </button>
            </form>
        </main>
    );
}
