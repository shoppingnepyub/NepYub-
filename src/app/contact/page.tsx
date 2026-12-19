import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="font-display text-2xl font-700 text-ink">Contact Us</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Questions about an order, a product, or selling on NepYub? Reach out below.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
        <form className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Name</label>
            <input className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Email</label>
            <input type="email" className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Message</label>
            <textarea rows={5} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
          </div>
          <Button type="submit">Send Message</Button>
        </form>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-ink-soft">
            <Mail size={18} className="text-brand" /> support@nepyub.example
          </div>
          <div className="flex items-center gap-3 text-sm text-ink-soft">
            <Phone size={18} className="text-brand" /> +977-1-4XXXXXX
          </div>
          <div className="flex items-center gap-3 text-sm text-ink-soft">
            <MapPin size={18} className="text-brand" /> New Baneshwor, Kathmandu, Nepal
          </div>
          <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-black/5">
            <iframe
              title="NepYub office location"
              className="h-full w-full"
              loading="lazy"
              src="https://www.google.com/maps?q=Kathmandu,Nepal&output=embed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
