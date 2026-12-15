import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";
import { Categoryfaq } from "@reactedge/nextjs-adapter/components";
import "@/styles/components/faq.css"

interface FaqProps {
  title: string;
  description: string;
  entityId: string;
}

export default function Faq({ title, description, entityId }: FaqProps) {
  return (
    <section
      aria-labelledby="faq-title"
      className="bg-background text-foreground"
    >
      <Card className="mx-auto max-w-6xl border-0 bg-transparent py-12 shadow-none ring-0 md:py-16">
        <CardHeader className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Frequently Asked Questions
          </p>

          <h2
            id="faq-title"
            className="font-serif text-4xl text-primary md:text-5xl"
          >
            {title}
          </h2>

          <p className="text-lg text-muted-foreground">{description}</p>
        </CardHeader>

        <CardContent>
          <Categoryfaq entityId={entityId} />
        </CardContent>
      </Card>
    </section>
  );
}
