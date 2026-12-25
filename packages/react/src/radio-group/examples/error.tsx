import { Radio, RadioGroup } from "newsprint-ui";
import { useState } from "react";

export default function WithError() {
  const [name, setName] = useState("");

  return (
    <RadioGroup
      label="Sign it with"
      name="signature"
      required
      value={name}
      onValueChange={setName}
      error={!name && "Choose a name to print"}
    >
      <Radio value="full">My full name</Radio>
      <Radio value="initials">My initials</Radio>
    </RadioGroup>
  );
}
