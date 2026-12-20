"use client";

import { useActionState, useState } from "react";
import { register, type RegisterState } from "../actions";

type Option = { value: string; label: string };

type RegisterFormProps = {
  configured: boolean;
  defaultCategory: string;
  defaultLang: string;
  groups: Option[];
  languages: Option[];
  labels: {
    start: string;
    creating: string;
    name: string;
    email: string;
    password: string;
    check: string;
    err: string;
    missingConfig: string;
    passwordMin: string;
    alreadyExists: string;
  };
};

export function RegisterForm({
  configured,
  defaultCategory,
  defaultLang,
  groups,
  languages,
  labels,
}: RegisterFormProps) {
  const initialState: RegisterState = {
    status: configured ? "idle" : "missingConfig",
  };
  const [state, formAction, isPending] = useActionState(register, initialState);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [language, setLanguage] = useState(defaultLang);

  const errorText =
    state.status === "missingConfig"
      ? labels.missingConfig
      : state.status === "passwordMin"
        ? labels.passwordMin
        : state.status === "alreadyExists"
          ? labels.alreadyExists
          : state.status === "error"
            ? state.message || labels.err
            : null;

  return (
    <form action={formAction} className="wrap grid max-w-md gap-3">
      <h2>{labels.start}</h2>
      {errorText && (
        <p
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800"
        >
          {errorText}
        </p>
      )}
      {state.status === "check" && (
        <p role="status" className="rounded-md bg-mint p-3 text-sm text-navy">
          {labels.check} {state.message ? `(${state.message})` : ""}
        </p>
      )}
      <input
        name="name"
        required
        maxLength={80}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={labels.name}
        aria-label={labels.name}
      />
      <input
        name="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={labels.email}
        aria-label={labels.email}
      />
      <input
        name="password"
        type="password"
        minLength={8}
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder={labels.password}
        aria-label={labels.password}
      />
      <select
        name="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {groups.map((g) => (
          <option key={g.value} value={g.value}>
            {g.label}
          </option>
        ))}
      </select>
      <select
        name="language"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        {languages.map((l) => (
          <option key={l.value} value={l.value}>
            {l.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={isPending || state.status === "check"}
        className="btn disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? labels.creating : labels.start}
      </button>
    </form>
  );
}
