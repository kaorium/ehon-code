import type { Course } from "../types";
import thumbnail from "../../../assets/images/courses/docker/thumbnail.svg";

export const dockerCourse: Course = {
  slug: "docker",
  title: "Docker入門",
  image: thumbnail,
  thumbnailColor: "#efe4d8",
  description: `Dockerの世界をのぞいて、コンテナの仕組みを楽しく学びましょう`,

  lessons: [
    {
      number: 1,
      title: "Dockerとは？",

      slides: [
        {
          number: 1,
          heading: "Dockerとは？",
          description: `Dockerとは、アプリを動かすために必要なものを
ひとまとめにして動かせる仕組みのことです。`,
        },
        {
          number: 1,
          heading: "Dockerがない世界",
          description: `例えば、あなたがラーメン屋を開くと想像してみましょう。

ラーメン屋を開くたびに、
以下のような準備が必要になります。
- ガスコンロを設置する
- 冷蔵庫を用意する
- 調理器具を揃える
- 食材を用意する
- 水道や電気を整備する
`,
        },
      ],
    },
  ],
};
