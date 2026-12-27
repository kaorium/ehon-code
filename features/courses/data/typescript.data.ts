import type { Course } from "../types";

import thumbnail from "../../../assets/images/courses/typescript/thumbnail.svg";
import lesson01Slide01 from "../../../assets/images/courses/typescript/lessons/01/slide-01.png";

export const typeScriptCourse: Course = {
  slug: "typescript",
  title: "TypeScript入門",
  image: thumbnail,
  thumbnailColor: "#C1DCFC",
  description: `TypeScriptの基礎を学び、
型の使い方を身につけましょう。`,

  lessons: [
    {
      number: 1,
      title: "Record型",

      slides: [
        {
          number: 1,
          image: lesson01Slide01,
          description: `Record（レコード）とは、
英語で「記録」という意味です。

プログラミングでは、複数の項目とその値を
ひとまとまりにしたデータをレコードと呼びます。

例えば、名前・年齢・住所などをまとめた
ユーザー情報もレコードの一例です。`,
        },
      ],
    },
  ],
};
