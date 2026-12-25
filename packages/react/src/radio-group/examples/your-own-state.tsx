import { Radio, RadioGroup, Text } from "newsprint-ui";
import { useState } from "react";

const prices: Record<string, string> = {
  day: "€14",
  year: "€60",
};

export default function YourOwnState() {
  const [ticket, setTicket] = useState("day");

  return (
    <div>
      <RadioGroup
        label="Visit for"
        name="visit"
        value={ticket}
        onValueChange={setTicket}
      >
        <Radio value="day">One day</Radio>
        <Radio value="year">A whole year</Radio>
      </RadioGroup>
      <Text size="base">Price: {prices[ticket]}</Text>
    </div>
  );
}
