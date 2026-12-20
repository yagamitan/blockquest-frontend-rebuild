import { useState } from "react";

const API = import.meta.env.VITE_API;

export default function UsernameForm({ token, username, onUpdate }) {
  const [value, setValue] = useState(username);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(API + "/users/me", {
        method: "PATCH",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ username: value.trim() }),
      });
      if (!response.ok) throw new Error(response.status === 400 ? await response.text() :
        response.status === 409 || response.status === 500 ? "That name may be taken. Try another." : "Please log in again.");
      const user = await response.json();
      onUpdate(user.username);
      window.dispatchEvent(new Event("blockquest-player-updated"));
      setMessage("Explorer name updated.");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  return <form className="username-form" onSubmit={submit}>
    <label>Explorer name
      <input value={value} onChange={(event) => setValue(event.target.value)}
        minLength={3} maxLength={30} pattern="[a-zA-Z0-9_]+" required />
    </label>
    <button disabled={busy || value.trim() === username}>Save name</button>
    {message && <p role="status">{message}</p>}
  </form>;
}
