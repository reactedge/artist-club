import { CardContent } from "@/components/ui/card";
import { Categoryfaq } from "@reactedge/nextjs-adapter/components";
import "@/styles/components/faq.css";

export default function Faq({ title, entityId }: { title: string; entityId: string }) {
  return (
    <CardContent variant="brand" className="help-faq" aria-labelledby="faq-title" role="region">
      <h2 className="brand-card__caption" id="faq-title">{title}</h2>
      <Categoryfaq entityId={entityId} />
    </CardContent>
  );
}
