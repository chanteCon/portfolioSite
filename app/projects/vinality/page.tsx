import { ArrowUpRight, Disc3, ShieldCheck, Library, Headphones, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function VinalityPage() {
    return (
        <div className="flex flex-col gap-12">
            <section>
                <p className="text-sm text-accent">PERSONAL PROJECT · IN DEVELOPMENT</p>

                <h1 className="mt-2 text-3xl text-primary sm:text-4xl">Vinality</h1>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                    A vinyl collection management application integrating the Discogs API, allowing
                    users to connect their Discogs accounts and manage their physical music
                    collections.
                </p>
                <br />
                <Link
                    href={'https://github.com/chanteCon/vinylApp'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-primary transition-colors hover:bg-secondary"
                >
                    View on GitHub
                    <ArrowUpRight className="size-4" />
                </Link>
            </section>

            <section>
                <h2 className="text-2xl text-primary">Overview</h2>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                    Vinality aims to help users manage their physical vinyl collections, track
                    listening habits and discover music through personalised recommendations based
                    on their collections and listening statistics.
                </p>
            </section>

            <section>
                <h2 className="text-2xl text-primary">Current Implementation</h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-md border border-border bg-card p-5">
                        <ShieldCheck className="size-5 text-accent" />

                        <h3 className="mt-3 text-base">OAuth Authentication</h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Integrated Discogs OAuth 1.0a, allowing users to sign up and log in
                            using their existing Discogs accounts and authorise access to their
                            Discogs data.
                        </p>
                    </div>

                    <div className="rounded-md border border-border bg-card p-5">
                        <Disc3 className="size-5 text-accent" />

                        <h3 className="mt-3 text-base">User & Session Management</h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Integrated Better Auth to manage application users and sessions,
                            separating application authentication from Discogs account
                            authorisation.
                        </p>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-2xl text-primary">Planned Development</h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-md border border-border bg-card p-5">
                        <Library className="size-5 text-accent" />

                        <h3 className="mt-3 text-base">Collection Management</h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Implement collection retrieval and CRUD functionality, allowing users to
                            manage their physical vinyl collections.
                        </p>
                    </div>

                    <div className="rounded-md border border-border bg-card p-5">
                        <Headphones className="size-5 text-accent" />

                        <h3 className="mt-3 text-base">Listening Statistics</h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Build a listening tracker to record listening habits and generate
                            statistics about users&apos; music consumption.
                        </p>
                    </div>

                    <div className="rounded-md border border-border bg-card p-5 sm:col-span-2">
                        <Sparkles className="size-5 text-accent" />

                        <h3 className="mt-3 text-base">Personalised Recommendations</h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Develop music recommendations based on users&apos; vinyl collections and
                            listening statistics.
                        </p>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-2xl text-primary">Future Extensions</h2>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                    Explore Spotify integration to connect users&apos; streaming activity with their
                    physical music collections, providing a more complete picture of their listening
                    habits.
                </p>
            </section>

            <section>
                <h2 className="text-2xl text-primary">Technology</h2>

                <div className="mt-4 flex flex-wrap gap-2">
                    {[
                        'Flutter',
                        'Dart',
                        'TypeScript',
                        'Node.js',
                        'Express',
                        'PostgreSQL',
                        'Prisma',
                        'Better Auth',
                        'OAuth 1.0a',
                        'Discogs API',
                    ].map((technology) => (
                        <span
                            key={technology}
                            className="rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                        >
                            {technology}
                        </span>
                    ))}
                </div>
            </section>
        </div>
    );
}
