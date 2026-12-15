import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Intro() {
    return (
        <section
            aria-labelledby="intro-title"
            className="bg-primary text-primary-foreground"
        >
            <Card
                className="mx-auto max-w-5xl border-0
                           bg-transparent py-16 text-inherit
                           shadow-none md:py-24"
            >
                <CardHeader className="space-y-4 text-center">
                    <p className="text-sm uppercase tracking-widest">
                        Learn. Speak. Connect.
                    </p>

                    <h1
                        id="intro-title"
                        className="font-serif text-4xl
                                   font-medium md:text-6xl"
                    >
                        French, a little differently.
                    </h1>
                </CardHeader>

                <CardContent
                    className="mx-auto max-w-3xl space-y-6 text-center"
                >
                    <p className="text-xl">
                        Discover French through everyday conversations,
                        games, puzzles and stories.
                    </p>

                    <p className="text-lg opacity-90">
                        A relaxed and friendly approach to exploring
                        the French language and culture, individually
                        or in small groups.
                    </p>

                    <Button asChild variant="secondary" size="lg">
                        <Link href="/lessons">
                            Discover the lessons
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </section>
    );
}