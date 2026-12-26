import { Button, Field, FieldGroup, Notice, Select } from "newsprint-ui";
import { useState } from "react";
import { Code } from "../mdx.tsx";
import { ColourInput } from "./colour-input.tsx";
import { Sample } from "./sample.tsx";
import {
  corners,
  cssOf,
  defaultChoices,
  findPaleColours,
  fonts,
  fontsToAdd,
  schemes,
  steps,
  type ThemeChoices,
} from "./theme.ts";

const roles = [
  { name: "headline", label: "Headlines" },
  { name: "reading", label: "Reading" },
  { name: "control", label: "Controls" },
] as const;

export function ThemeMaker() {
  const [choices, setChoices] = useState(defaultChoices);
  const change = (part: Partial<ThemeChoices>) => setChoices((current) => ({ ...current, ...part }));
  const css = cssOf(choices);
  const pale = findPaleColours(choices);
  const missing = fontsToAdd(choices);

  return (
    <div className="maker">
      <form className="maker-form" onSubmit={(event) => event.preventDefault()}>
        {schemes.map((scheme) => (
          <FieldGroup key={scheme} label={scheme === "light" ? "Light" : "Dark"}>
            <div className="maker-row">
              {(["page", "ink"] as const).map((name) => (
                <Field key={name} label={name === "page" ? "Page" : "Ink"}>
                  <ColourInput
                    value={choices[scheme][name]}
                    onChange={(event) => change({ [scheme]: { ...choices[scheme], [name]: event.target.value } })}
                  />
                </Field>
              ))}
            </div>
          </FieldGroup>
        ))}
        <Field label="Block">
          <ColourInput value={choices.block} onChange={(event) => change({ block: event.target.value })} />
        </Field>
        {roles.map(({ name, label }) => (
          <Field key={name} label={label}>
            <Select value={choices[name]} onChange={(event) => change({ [name]: event.target.value })}>
              {Object.keys(fonts).map((font) => (
                <option key={font}>{font}</option>
              ))}
            </Select>
          </Field>
        ))}
        <Field label="Corners">
          <Select value={choices.corner} onChange={(event) => change({ corner: Number(event.target.value) })}>
            {corners.map((corner) => (
              <option key={corner} value={corner}>
                {corner ? `${corner}px` : "Square"}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Spacing step">
          <Select value={choices.step} onChange={(event) => change({ step: Number(event.target.value) })}>
            {steps.map((step) => (
              <option key={step} value={step}>
                {step}px
              </option>
            ))}
          </Select>
        </Field>
        <Button variant="text" onClick={() => setChoices(defaultChoices)}>
          Start again
        </Button>
      </form>
      <style>{css}</style>
      <div className="maker-samples">
        {schemes.map((scheme) => (
          <Sample key={scheme} scheme={scheme} />
        ))}
      </div>
      <div className="maker-result">
        <div role="status">
          {pale.length ? (
            <Notice variant="error" role="none" iconText="Too pale:">
              Some readers cannot read these colours.
              <ul>
                {pale.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </Notice>
          ) : (
            <Notice variant="success" role="none">
              Every colour has enough contrast.
            </Notice>
          )}
        </div>
        {css ? (
          <Code>
            <code>{css}</code>
          </Code>
        ) : (
          <p>Change something, and your CSS file appears here.</p>
        )}
        {css && missing.length > 0 && <p>Add these fonts to your site yourself: {missing.join(", ")}.</p>}
      </div>
    </div>
  );
}
