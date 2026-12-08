import { Form, Link, usePage } from '@inertiajs/react';

interface Contact {
    id: number;
    email: string;
    message: string;
    created_at: string;
}

interface PaginatorLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface ContactsPaginator {
    data: Contact[];
    current_page: number;
    last_page: number;
    total: number;
    links: PaginatorLink[];
}

interface Props {
    contacts: ContactsPaginator;
}

interface SharedAuth {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
}

export default function Contacts({ contacts }: Props) {
    const { auth } = usePage().props as SharedAuth;

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
            <header className="border-b border-white/10">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                    <div>
                        <p className="text-lg font-medium tracking-tight">Contacts</p>
                        <p className="text-sm text-zinc-400">
                            {auth?.user?.email ?? 'Admin'} · {contacts.total} total
                        </p>
                    </div>
                    <Form action="/logout" method="post">
                        {({ processing }) => (
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-white/10 px-3 py-1.5 text-sm hover:bg-white/15 disabled:opacity-60"
                            >
                                Log out
                            </button>
                        )}
                    </Form>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                {contacts.data.length === 0 ? (
                    <p className="text-zinc-400">No contacts yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm">
                            <thead className="border-b border-white/10 text-zinc-400">
                                <tr>
                                    <th className="px-3 py-3 font-medium">Email</th>
                                    <th className="px-3 py-3 font-medium">Message</th>
                                    <th className="px-3 py-3 font-medium whitespace-nowrap">Received</th>
                                </tr>
                            </thead>
                            <tbody>
                                {contacts.data.map((contact) => (
                                    <tr key={contact.id} className="border-b border-white/5 align-top">
                                        <td className="px-3 py-4 whitespace-nowrap text-zinc-100">{contact.email}</td>
                                        <td className="max-w-xl px-3 py-4 whitespace-pre-wrap text-zinc-300">
                                            {contact.message}
                                        </td>
                                        <td className="px-3 py-4 whitespace-nowrap text-zinc-400">
                                            {new Date(contact.created_at).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {contacts.last_page > 1 && (
                    <nav className="mt-8 flex flex-wrap gap-2" aria-label="Pagination">
                        {contacts.links.map((link, index) => {
                            if (!link.url) {
                                return (
                                    <span
                                        key={`${link.label}-${index}`}
                                        className="rounded-md px-3 py-1.5 text-sm text-zinc-500"
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                );
                            }

                            return (
                                <Link
                                    key={`${link.label}-${index}`}
                                    href={link.url}
                                    className={`rounded-md px-3 py-1.5 text-sm ${
                                        link.active
                                            ? 'bg-red-500 text-white'
                                            : 'bg-white/10 text-zinc-200 hover:bg-white/15'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            );
                        })}
                    </nav>
                )}
            </main>
        </div>
    );
}
