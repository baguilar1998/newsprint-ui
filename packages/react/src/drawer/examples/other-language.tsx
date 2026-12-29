import { Button, Drawer } from "newsprint-ui";
import { useRef } from "react";

export default function OtherLanguage() {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <div dir="rtl" lang="ar">
      <Button onClick={() => menu.current?.showModal()}>
        القائمة
      </Button>
      <Drawer ref={menu} title="القائمة" closeText="إغلاق">
        <nav aria-label="كل الأقسام">
          <ul>
            <li>
              <a href="#stories">قصص</a>
            </li>
            <li>
              <a href="#works">أعمال</a>
            </li>
            <li>
              <a href="#shows">معارض</a>
            </li>
          </ul>
        </nav>
      </Drawer>
    </div>
  );
}
