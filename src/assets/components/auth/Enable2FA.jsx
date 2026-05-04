import { useEffect, useState } from "react";
import { apiFetch } from "../api/apiFetch";

export default function Enable2FA() {
  const [qr, setQr] = useState(null);
  const [code, setCode] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await apiFetch(
      "https://localhost:7225/api/Account/2fa/setup",
      { method: "POST" }
    );

    setQr(data.uri);
  };

  const confirm = async () => {
    await apiFetch(
      "https://localhost:7225/api/Account/2fa/confirm",
      {
        method: "POST",
        body: JSON.stringify({ code })
      }
    );

    alert("2FA bekapcsolva");
  };

  return (
    <div>
      <h2>2FA Setup</h2>

      {qr && <img src={`https://api.qrserver.com/v1/create-qr-code/?data=${qr}`} />}

      <input
        placeholder="Kód"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={confirm}>Aktiválás</button>
    </div>
  );
}