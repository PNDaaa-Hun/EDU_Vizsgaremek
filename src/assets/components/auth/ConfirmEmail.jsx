import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function ConfirmEmail() {
  const [params] = useSearchParams();

  useEffect(() => {
    const confirm = async () => {
      await fetch(
        `https://localhost:7225/api/Account/confirm-email?userId=${params.get(
          "userId"
        )}&token=${params.get("token")}`
      );
    };

    confirm();
  }, []);

  return <h2>Email megerősítve</h2>;
}