import { useReducer, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/portfolio";
import { Icon, Reveal } from "./ui";

type Channel = "whatsapp" | "email";
type Fields = { name: string; email: string; subject: string; message: string };
type State = { values: Fields; errors: Partial<Record<keyof Fields, string>>; status: "idle" | Channel };
type Action = { type: "change"; field: keyof Fields; value: string } | { type: "errors"; errors: State["errors"] } | { type: "sent"; channel: Channel };

const empty: Fields = { name: "", email: "", subject: "", message: "" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "change":
      return { ...state, status: "idle", values: { ...state.values, [action.field]: action.value }, errors: { ...state.errors, [action.field]: undefined } };
    case "errors":
      return { ...state, errors: action.errors };
    case "sent":
      // Keep what they typed, in case WhatsApp or the email app does not open.
      return { ...state, errors: {}, status: action.channel };
  }
}

function validate(v: Fields) {
  const e: State["errors"] = {};
  if (!v.name.trim()) e.name = "Please enter your name";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Please enter a valid email";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters";
  return e;
}

function Field({ id, label, value, error, onChange, textarea, type = "text" }: {
  id: keyof Fields; label: string; value: string; error?: string; textarea?: boolean; type?: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const props = { id, name: id, value, onChange, placeholder: " ", "aria-invalid": !!error };
  return (
    <div className={`field ${error ? "error" : ""}`}>
      {textarea ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
      <label htmlFor={id}>{label}</label>
      <AnimatePresence>
        {error && (
          <motion.small className="field-error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.small>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const [state, dispatch] = useReducer(reducer, { values: empty, errors: {}, status: "idle" });
  const { values, errors } = state;
  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    dispatch({ type: "change", field: e.target.name as keyof Fields, value: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send("whatsapp");
  };

  const send = (channel: Channel) => {
    const errs = validate(values);
    if (Object.keys(errs).length) return dispatch({ type: "errors", errors: errs });
    const subject = values.subject.trim() || `Project enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    if (channel === "whatsapp") {
      window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`*${subject}*\n\n${body}`)}`, "_blank", "noopener");
    } else window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    dispatch({ type: "sent", channel });
  };

  return (
    <section className="section" id="contact">
      <div className="container contact">
        <Reveal className="contact-info">
          <span className="eyebrow">06 — Contact</span>
          <h2>
            Get in <span className="grad">touch</span>
          </h2>
          <p className="muted">Open to freelance projects, full‑time roles and collaborations. I usually reply within 24 hours.</p>
          <ul className="contact-list">
            <li>
              <span className="c-ico">✉️</span>
              <div>
                <small>Email</small>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </li>
            <li>
              <span className="c-ico">💬</span>
              <div>
                <small>WhatsApp</small>
                <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener">
                  {profile.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{3})$/, "+$1 $2 $3 $4")}
                </a>
              </div>
            </li>
            <li>
              <span className="c-ico">📍</span>
              <div>
                <small>Location</small>
                <span>{profile.location}</span>
              </div>
            </li>
            <li>
              <span className="c-ico">💻</span>
              <div>
                <small>GitHub</small>
                <a href={profile.github} target="_blank" rel="noopener">
                  {profile.github.replace("https://", "")}
                </a>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact-form" onSubmit={submit} noValidate>
            <Field id="name" label="Your name" value={values.name} error={errors.name} onChange={change} />
            <Field id="email" label="Your email" type="email" value={values.email} error={errors.email} onChange={change} />
            <Field id="subject" label="Subject" value={values.subject} onChange={change} />
            <Field id="message" label="Tell me about your project" textarea value={values.message} error={errors.message} onChange={change} />
            <motion.button className="btn btn-primary full" type="submit" whileTap={{ scale: 0.97 }}>
              Send on WhatsApp <Icon name="whatsapp" />
            </motion.button>
            <button className="btn btn-ghost full" type="button" onClick={() => send("email")}>
              Send by email <Icon name="mail" />
            </button>
            <AnimatePresence>
              {state.status !== "idle" && (
                <motion.p className="form-note" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {state.status === "whatsapp" ? "Opening WhatsApp. Press send there to finish." : "Opening your email app. Press send there to finish."}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
