import { Checkbox, TextLink } from "newsprint-ui";
import { useState } from "react";

export default function WithError() {
  const [agreed, setAgreed] = useState(false);

  return (
    <Checkbox
      name="terms"
      required
      checked={agreed}
      onChange={(event) => setAgreed(event.target.checked)}
      error={!agreed && "Agree before you comment"}
    >
      I agree to the{" "}
      <TextLink href="#rules">house rules</TextLink>
    </Checkbox>
  );
}
