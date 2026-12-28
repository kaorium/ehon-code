import type { Course } from "../types";
import thumbnail from "../../../assets/images/courses/docker/thumbnail.svg";

import lesson01Slide01 from "../../../assets/images/courses/docker/lessons/01/slide-01.svg";

export const dockerCourse: Course = {
  slug: "docker",
  title: "Docker入門",
  image: thumbnail,
  thumbnailColor: "#efe4d8",
  description: `Dockerの基本やコンテナの仕組みを\n楽しく理解しましょう`,

  lessons: [
    {
      number: 1,
      title: "Dockerとは？",
      slides: [
        {
          number: 1,
          heading: "Dockerをはじめよう",
          image: lesson01Slide01,
          description: `Dockerとは、アプリケーションを動かすために必要なものを
ひとまとめにして動かせるツールです。

Dockerを使うと、
どんなことが便利になるのでしょうか？

まずは、身近な例を使ってDockerの世界をのぞいてみましょう。`,
        },
        {
          number: 2,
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
