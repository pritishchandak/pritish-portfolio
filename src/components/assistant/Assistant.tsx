import { Bot, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { staticAssistant, suggestedQuestions, type AssistantAnswer, type AssistantBackend } from "../../utils/assistant";

interface AssistantProps {
  /** Replace with a backend that calls a server-side proxy to add real AI later. Never put API keys in the frontend. */
  backend?: AssistantBackend;
}

export function Assistant({ backend = staticAssistant }: AssistantProps) {
  const inputId = useId();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<AssistantAnswer | null>(null);
  const [loading, setLoading] = useState(false);

  async function ask(text: string) {
    const value = text.trim();
    if (!value) return;
    setQuestion(value);
    setLoading(true);
    try {
      setAnswer(await backend.ask(value));
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(question);
  };

  return (
    <div className="card p-5 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-accent/15 text-accent"><Bot size={20} aria-hidden="true" /></span>
        <p className="text-sm leading-relaxed text-muted">
          Answers are generated from Pritish's verified career data using predefined templates. This is a static knowledge base, not a live AI model, so it will say so when it does not know something.
        </p>
      </div>

      <p className="label mt-6">Try a question</p>
      <ul className="flex flex-wrap gap-2">
        {suggestedQuestions.map((item) => (
          <li key={item}>
            <button type="button" className="chip min-h-[36px] text-left hover:border-accent" onClick={() => void ask(item)}>{item}</button>
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} className="mt-6">
        <label htmlFor={inputId} className="label">Or ask your own</label>
        <div className="flex gap-2">
          <input id={inputId} className="field" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="e.g. What cloud technologies has he used?" maxLength={200} />
          <button type="submit" className="btn btn-solid shrink-0" disabled={loading || !question.trim()}>
            <Send size={16} aria-hidden="true" /> Ask
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {loading && <p className="text-sm text-muted">Looking that up in the career profile…</p>}
        {!loading && answer && (
          <div className={`rounded-lg border p-5 ${answer.answered ? "border-accent/30 bg-accent/5" : "border-dashed border-line/30"}`}>
            <p className="font-semibold">{answer.question}</p>
            <div className="mt-3 grid gap-2.5 text-sm leading-relaxed">
              {answer.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {answer.references.length > 0 && (
              <>
                <p className="label mt-5">Related</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {answer.references.map((reference) => (
                    <li key={reference.to + reference.label}><Link className="text-accent hover:underline" to={reference.to}>{reference.label}</Link></li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
