"use client";

import { useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface QA {
  id: string;
  question: string;
  answer?: string;
}

const sampleQA: QA[] = [
  { id: "q1", question: "Does this come with an official warranty card?", answer: "Yes, a 1-year official warranty card is included in the box." },
  { id: "q2", question: "Is cash on delivery available in Chitwan?", answer: "Yes, COD is available in most districts including Chitwan." },
];

export default function ProductQA() {
  const [items, setItems] = useState(sampleQA);
  const [draft, setDraft] = useState("");

  function submitQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setItems((prev) => [{ id: `q${prev.length + 1}`, question: draft.trim() }, ...prev]);
    setDraft("");
    // TODO: persist the question to Firestore under /products/{id}/questions
  }

  return (
    <section>
      <div className="flex items-center gap-2">
        <MessageCircleQuestion size={20} className="text-ink-soft" />
        <h2 className="font-display text-lg font-700 text-ink">Questions & Answers</h2>
      </div>
      <form onSubmit={submitQuestion} className="mt-3 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask a question about this product"
          className="flex-1 rounded-full border border-black/10 px-4 py-2 text-sm outline-none focus:border-brand"
        />
        <Button type="submit">Ask</Button>
      </form>
      <div className="mt-4 space-y-3">
        {items.map((qa) => (
          <div key={qa.id} className="rounded-xl border border-black/5 p-4 text-sm">
            <p className="font-medium text-ink">Q: {qa.question}</p>
            {qa.answer ? (
              <p className="mt-1 text-ink-soft">A: {qa.answer}</p>
            ) : (
              <p className="mt-1 text-ink-muted">Awaiting an answer from the seller.</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
