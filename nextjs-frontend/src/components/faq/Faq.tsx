import { CardContent } from "@/components/ui/card";
import CategoryFaq from "@/app/reactedge/widgets/CategoryFaq";
import "@/styles/components/faq.css";

export default async function Faq({ title, entityId }: { title: string; entityId: string }) {
  const { default: questions } = await import(`@/app/reactedge/contracts/categoryfaq/${entityId}.json`);
  return (
    <CardContent variant="brand" className="help-faq" aria-labelledby="faq-title" role="region">
      <h2 className="brand-card__caption" id="faq-title">{title}</h2>
      <CategoryFaq key={entityId} questions={questions} />
    </CardContent>
  );
}
