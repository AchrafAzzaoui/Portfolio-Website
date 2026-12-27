import { useState } from "react";
import { API_BASE } from "../../config/api";

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", message: "" };

    if (!formState.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    }

    if (!formState.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!validateForm()) {
      const form = e.currentTarget;
      requestAnimationFrame(() => {
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(`${API_BASE}/sendContactFormSubmission`, {
        method: "POST",
        body: JSON.stringify(formState),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error();
      setFormState({ name: "", email: "", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === "success" || status === "error") setStatus("idle");
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section
      className="flex flex-col items-center gap-12 mt-section"
      id="contact"
    >
      <div className="max-w-3xl mx-auto w-full">
        <h2 className="text-section font-semibold mb-8 text-center">
          Contact
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="mb-1 block font-medium" htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                className="form-input px-4 py-3"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-danger" id="name-error">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                className="form-input px-4 py-3"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-danger" id="email-error">{errors.email}</p>
              )}
            </div>
          </div>
          <div>
            <label className="mb-1 block font-medium" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formState.message}
              onChange={handleChange}
              className="form-input p-4 resize-none"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
                <p className="mt-1 text-sm text-danger" id="message-error">{errors.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full py-3 px-6 bg-accent hover:bg-accent-hover rounded-lg font-medium text-on-accent transition-colors disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send"}
          </button>
          {status === "success" && (
            <p role="status" className="text-sm text-fg-secondary">Message sent.</p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm text-danger">
              Couldn't send. Try again or email me.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
