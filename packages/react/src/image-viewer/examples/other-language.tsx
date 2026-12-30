import {
  Figure,
  ImageViewer,
  ImageViewerPicture,
} from "newsprint-ui";
import { fruit, quilt } from "./art.ts";

export default function OtherLanguage() {
  return (
    <div dir="rtl" lang="ar">
      <ImageViewer
        label="صور"
        openText="انظر عن قرب"
        closeText="إغلاق"
        zoomInText="تكبير"
        zoomOutText="تصغير"
        previousText="الصورة السابقة"
        nextText="الصورة التالية"
        countText={({ current, total }) =>
          `${current} من ${total}`
        }
        loadingText="جارٍ تحميل الصورة…"
        missingText="تعذر تحميل هذه الصورة."
      >
        <Figure caption="ثلاث فواكه.">
          <ImageViewerPicture>
            <img {...fruit} alt="ثلاث فواكه على طاولة." />
          </ImageViewerPicture>
        </Figure>
        <Figure caption="لحاف.">
          <ImageViewerPicture>
            <img {...quilt} alt="مربعات ومثلثات." />
          </ImageViewerPicture>
        </Figure>
      </ImageViewer>
    </div>
  );
}
