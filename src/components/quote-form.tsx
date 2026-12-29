import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { budgets, companySizes, quoteSchema, timelines, type QuoteInput } from "@/lib/quote-schema";
import { submitQuote } from "@/lib/quote.functions";
import { services } from "@/lib/site-data";

type Field = keyof QuoteInput;
type Errors = Partial<Record<Field, string>>;

const empty: QuoteInput = {
  name: "",
  email: "",
  company: "",
  companySize: "",
  service: "",
  budget: "",
  timeline: "",
  details: "",
  trap: "",
};

const serviceOptions = [...services.map((s) => s.title), "Not sure yet"];

function isField(key: unknown): key is Field {
  return typeof key === "string" && key in empty;
}

export function QuoteForm() {
  const [values, setValues] = useState<QuoteInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitQuote);

  const mutation = useMutation({
    mutationFn: (input: QuoteInput) => send({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
      } else {
        toast.error("We couldn't send your request. Please try again.");
      }
    },
    onError: () => toast.error("We couldn't send your request. Please try again."),
  });

  function set(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((prev) => {
      if (prev[field] === undefined) return prev;
      const { [field]: _removed, ...rest } = prev;
      return rest;
    });
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (isField(key) && next[key] === undefined) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-border bg-card p-10 text-center"
        data-testid="quote-success"
      >
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h2 className="mt-5 text-2xl font-bold">Your request is in.</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Thank you. We'll review your project and reply by email with a quote.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
          Send another request
        </Button>
      </div>
    );
  }

  const text = (field: Field, label: string, type = "text", autoComplete?: string) => (
    <div className="space-y-2">
      <Label htmlFor={field}>{label}</Label>
      <Input
        id={field}
        type={type}
        value={values[field]}
        onChange={(e) => set(field, e.target.value)}
        aria-invalid={errors[field] !== undefined}
        {...(autoComplete ? { autoComplete } : {})}
        className="h-11"
      />
      {errors[field] ? <p className="text-sm text-destructive">{errors[field]}</p> : null}
    </div>
  );

  const choice = (field: Field, label: string, options: string[]) => (
    <div className="space-y-2">
      <Label htmlFor={field}>{label}</Label>
      <Select value={values[field]} onValueChange={(v) => set(field, v)}>
        <SelectTrigger
          id={field}
          className="h-11 w-full"
          aria-invalid={errors[field] !== undefined}
        >
          <SelectValue placeholder="Choose one" />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errors[field] ? <p className="text-sm text-destructive">{errors[field]}</p> : null}
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative space-y-6 rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {text("name", "Your name", "text", "name")}
        {text("email", "Work email", "email", "email")}
        {text("company", "Company", "text", "organization")}
        {choice("companySize", "Company size", companySizes)}
        {choice("service", "What do you need?", serviceOptions)}
        {choice("budget", "Budget range", budgets)}
      </div>
      {choice("timeline", "When do you want to start?", timelines)}
      <div className="space-y-2">
        <Label htmlFor="details">Project details</Label>
        <Textarea
          id="details"
          rows={7}
          value={values.details}
          onChange={(e) => set("details", e.target.value)}
          aria-invalid={errors.details !== undefined}
          placeholder="What are you building or replacing? Which systems are involved? Who will use it?"
        />
        {errors.details ? <p className="text-sm text-destructive">{errors.details}</p> : null}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap", e.target.value)}
        />
      </div>
      <Button
        type="submit"
        disabled={mutation.isPending}
        className="h-12 w-full text-base md:w-auto md:px-8"
      >
        {mutation.isPending ? "Sending…" : "Send quote request"}
      </Button>
    </form>
  );
}
