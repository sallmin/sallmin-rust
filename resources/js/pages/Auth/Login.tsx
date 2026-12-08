import { Form } from '@inertiajs/react';

export default function Login() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-900 px-4 text-white antialiased">
            <div className="w-full max-w-md">
                <h1 className="text-center text-3xl font-light tracking-tight">sallm.in</h1>
                <p className="mt-2 text-center text-sm text-white/50">Admin login</p>

                <Form action="/login" method="post" className="mt-10 space-y-6">
                    {({ errors, processing }) => (
                        <>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-white">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    required
                                    className="mt-2 block w-full rounded-md border-0 bg-white/5 px-3 py-2 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-red-500"
                                />
                                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-white">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className="mt-2 block w-full rounded-md border-0 bg-white/5 px-3 py-2 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-red-500"
                                />
                                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <label className="flex items-center gap-2 text-sm text-white/70">
                                <input type="checkbox" name="remember" value="1" className="rounded border-white/20" />
                                Remember me
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-md bg-red-500 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-red-400 disabled:opacity-60"
                            >
                                Sign in
                            </button>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}
