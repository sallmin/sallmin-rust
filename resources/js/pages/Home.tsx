import { Form, usePage } from '@inertiajs/react';
import { useState } from 'react';

const socials = [
    { href: 'https://github.com/sallmin', src: '/logo/github.svg', alt: 'GitHub' },
    { href: 'https://www.linkedin.com/in/sallminrexha/', src: '/logo/linkedin.png', alt: 'LinkedIn' },
    { href: 'https://x.com/sallminrexha', src: '/logo/x.svg', alt: 'X' },
] as const;

export default function Home() {
    const { toast } = usePage().flash;
    const returnedFromSubmit = typeof toast === 'string';
    const [showContact, setShowContact] = useState(returnedFromSubmit);
    const [sent, setSent] = useState(returnedFromSubmit);

    const openContact = () => {
        setShowContact(true);
        requestAnimationFrame(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    };

    return (
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
            <div
                className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-[55%] justify-center transform-gpu overflow-hidden blur-3xl"
                aria-hidden
            >
                <div
                    className="pointer-events-none aspect-[1155/678] w-[28rem] max-w-none bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:w-[42rem]"
                    style={{
                        clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                    }}
                />
            </div>

            <section
                className={`animate-fade-up relative z-10 flex grow flex-col px-4 text-center ${
                    showContact ? 'justify-start py-10 sm:py-12' : 'justify-center py-8'
                }`}
                id="profile"
            >
                <div className="mx-auto w-full max-w-xl">
                    <img
                        src="/images/sallmin-portrait.jpg"
                        alt="Sallmin Rexha"
                        width={96}
                        height={96}
                        decoding="async"
                        className="mx-auto mb-5 size-20 rounded-full object-cover ring-1 ring-white/20 sm:size-24"
                    />
                    <h1 className="text-balance text-4xl font-medium tracking-tight text-white sm:text-[3.75rem] sm:leading-tight">
                        Sallmin Rexha
                    </h1>
                    <p className="mt-3 flex items-center justify-center gap-2 text-balance text-lg font-normal tracking-tight text-white/75 sm:text-xl">
                        Senior Software & AI Engineer
                        <img
                            src="/logo/laravel.svg"
                            alt="Laravel"
                            width={20}
                            height={20}
                            decoding="async"
                            className="size-5 shrink-0 sm:size-6"
                        />
                    </p>
                    <p className="mt-2 text-sm text-white/60">
                        from{' '}
                        <a
                            href="https://www.google.com/maps/place/Kosovo/@42.5617846,20.2427265,9z/data=!3m1!4b1!4m6!3m5!1s0x13537af354bf7df1:0xbfffeedfabc31791!8m2!3d42.6026359!4d20.902977!16zL20vMDRmaDM?entry=ttu&g_ep=EgoyMDI0MTExMC4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noreferrer"
                            className="text-red-400 underline-offset-2 hover:text-red-300 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                            Kosova 💙
                        </a>
                    </p>
                    <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed font-light tracking-tight text-white/85 sm:max-w-xl sm:text-lg">
                        Building software for 12+ years. SaaS, AI agents, eCommerce, automation and everything in
                        between. Family first, code second. Forever curious.
                    </p>
                    <p className="mt-3 text-balance font-normal tracking-tight text-white/90">
                        founder{' '}
                        <a
                            href="https://badcompany.dev"
                            target="_blank"
                            rel="noreferrer"
                            className="text-red-400 underline-offset-2 hover:text-red-300 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                            @badcompany.dev
                        </a>
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={openContact}
                            className="inline-flex h-11 items-center justify-center rounded-md bg-red-500 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                        >
                            Get in touch
                        </button>
                        <a
                            href="/cv?v=20261208"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-11 items-center justify-center rounded-md border border-white/25 px-5 text-sm font-medium text-white/80 transition hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                            View résumé
                        </a>
                    </div>
                </div>
            </section>

            {showContact && (
                <>
                    <hr className="mx-auto w-2/3 border-white/15" />

                    <section className="animate-fade-up relative z-10 mx-4 py-12 sm:py-16" id="contact">
                        <div className="relative mx-auto min-h-56 max-w-xl">
                            <div
                                className={`transition-all duration-500 ease-out ${
                                    sent
                                        ? 'pointer-events-none absolute inset-0 translate-y-2 scale-[0.98] opacity-0'
                                        : 'relative translate-y-0 scale-100 opacity-100'
                                }`}
                                aria-hidden={sent}
                            >
                                <Form action="/contacts" method="post" onSuccess={() => setSent(true)} resetOnSuccess>
                                    {({ errors, processing }) => (
                                        <>
                                            <div className="grid grid-cols-1 gap-x-8 gap-y-6">
                                                <div>
                                                    <label
                                                        htmlFor="email"
                                                        className="block text-sm/6 font-medium text-white"
                                                    >
                                                        Email
                                                    </label>
                                                    <div className="mt-2 flex rounded-md bg-white/5 ring-1 ring-inset ring-white/20 transition focus-within:ring-2 focus-within:ring-red-500">
                                                        <input
                                                            type="email"
                                                            id="email"
                                                            name="email"
                                                            required
                                                            autoComplete="email"
                                                            autoFocus
                                                            className="flex-1 border-0 bg-transparent py-2 pl-3 text-white outline-none focus:ring-0 sm:text-sm/6"
                                                        />
                                                    </div>
                                                    {errors.email && (
                                                        <small className="mt-1 block text-red-400">
                                                            {errors.email}
                                                        </small>
                                                    )}
                                                </div>
                                                <div>
                                                    <label
                                                        htmlFor="message"
                                                        className="block text-sm/6 font-semibold text-white"
                                                    >
                                                        Message
                                                    </label>
                                                    <textarea
                                                        id="message"
                                                        name="message"
                                                        rows={4}
                                                        required
                                                        className="mt-2.5 block w-full rounded-md bg-white/5 py-2 pl-3 text-white ring-1 ring-inset ring-white/20 outline-none transition focus:ring-2 focus:ring-red-500 sm:text-sm/6"
                                                    />
                                                    {errors.message && (
                                                        <small className="mt-1 block text-red-400">
                                                            {errors.message}
                                                        </small>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="mt-10">
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="block w-full rounded-md bg-red-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 disabled:opacity-60"
                                                >
                                                    {processing ? 'Sending…' : "Let's talk"}
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </div>

                            <div
                                className={`flex flex-col items-center justify-center transition-all duration-500 ease-out ${
                                    sent
                                        ? 'relative translate-y-0 scale-100 opacity-100'
                                        : 'pointer-events-none absolute inset-0 translate-y-2 scale-[0.98] opacity-0'
                                }`}
                                aria-live="polite"
                            >
                                <p className="animate-fade-in text-center text-3xl font-light tracking-tight text-red-500 sm:text-4xl">
                                    {typeof toast === 'string' ? toast : 'Thank you!'}
                                </p>
                                <p className="mt-3 max-w-sm text-center text-sm leading-relaxed text-white/70">
                                    I got your message and will get back to you soon.
                                </p>
                            </div>
                        </div>
                    </section>
                </>
            )}

            <footer className="relative z-10 mt-auto border-t border-white/10 px-4 py-6">
                <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
                    <div className="flex justify-center gap-3">
                        {socials.map((social) => (
                            <a
                                key={social.href}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-sm p-1 opacity-80 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                            >
                                <img
                                    src={social.src}
                                    width={20}
                                    height={20}
                                    alt={social.alt}
                                    decoding="async"
                                    className="size-5"
                                />
                            </a>
                        ))}
                    </div>
                    <p className="text-center text-xs text-white/50">sallm.in</p>
                    <p className="flex items-center justify-center gap-1.5 text-[10px] text-white/35">
                        Powered by Laravel Rust
                        <span className="rounded-full border border-white/20 px-1.5 py-px text-[9px] font-semibold tracking-wider text-white/60">
                            BETA
                        </span>
                    </p>
                </div>
            </footer>
        </div>
    );
}
