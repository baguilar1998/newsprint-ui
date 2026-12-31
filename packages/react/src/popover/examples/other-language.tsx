import { Footnote, Text } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <div dir="rtl" lang="ar">
      <Text>
        صُنع اللون الأزرق صدفةً في برلين
        <Footnote number="١" label="حاشية">
          ينس بارتول، ٢٠٠٨.
        </Footnote>
        ، ثم وصل إلى إيدو بالسفن.
      </Text>
    </div>
  );
}
