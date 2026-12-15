import { ContactUs } from "@reactedge/nextjs-adapter/components";
import registry from "../../../reactedge/artist-club/registry.json";

const widgets: Record<string, { active: boolean }> = registry;

export default function ContactForm({ instance = "contactus" }: { instance?: string }) {
  if (!widgets[instance]?.active) {
    return <p>The contact form is currently unavailable.</p>;
  }
  return <ContactUs widgetInstance={instance} />;
}
