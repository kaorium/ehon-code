import type { Course } from "../types";
import thumbnail from "../../../assets/images/courses/docker/thumbnail.svg";

import lesson01Slide01 from "../../../assets/images/courses/docker/lessons/01/slide-01.svg";
import lesson01Slide02 from "../../../assets/images/courses/docker/lessons/01/slide-02.svg";

export const dockerCourse: Course = {
  slug: "docker",
  title: "Docker入門",
  image: thumbnail,
  thumbnailColor: "#cde2f9",
  description: `Dockerの基本やコンテナの仕組みを\n楽しく学べる入門コースです`,

  lessons: [
    {
      number: 1,
      title: "Dockerとは？",
      slides: [
        {
          number: 1,
          heading: "Dockerとは？",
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
          image: lesson01Slide02,
          description: `例えば、あなたがラーメン屋を開くことになったとします。

ラーメン屋を開くには、以下の準備が必要になります。
- 食材を用意する
- 調理器具を揃える
- ガスコンロを設置する
- 冷蔵庫を用意する
- 水道や電気を整備する

別の場所でラーメン屋を開くときも、また同じ準備が必要です。
しかも、設備が違うとうまく調理できないかもしれません。`,
        },
      ],
    },
  ],
};
