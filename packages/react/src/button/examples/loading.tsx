import { Button } from "newsprint-ui";
import { useState } from "react";

const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export default function Loading() {
  const [loading, setLoading] = useState(false);
  const subscribe = async () => {
    setLoading(true);
    await wait(3000);
    setLoading(false);
  };
  return (
    <Button
      variant="main"
      loading={loading}
      loadingText="Subscribing…"
      onClick={subscribe}
    >
      Subscribe
    </Button>
  );
}
