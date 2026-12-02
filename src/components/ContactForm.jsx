import { useState } from "react";

function encode(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "contact",
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
        }),
      });
      if (!response.ok)
        throw new Error(
          `Contact form request failed with status ${response.status}`,
        );

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" name="contact" onSubmit={handleSubmit}>
      <input
        type="text"
        name="bot-field"
        hidden
        tabIndex={-1}
        autoComplete="off"
      />
      <div className="form-row">
        <label>
          Nom
          <input type="text" name="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" required />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" required rows={4} />
      </label>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi…" : "Envoyer"}
      </button>
      {status === "success" && (
        <p className="form-success" aria-live="polite">
          Message envoyé, merci !
        </p>
      )}
      {status === "error" && (
        <p className="form-error" role="alert">
          Erreur lors de l’envoi, réessayez.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
