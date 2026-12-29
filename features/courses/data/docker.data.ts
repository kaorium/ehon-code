import type { Course } from "../types";
import thumbnail from "../../../assets/images/courses/docker/thumbnail.svg";

import lesson01Slide01 from "../../../assets/images/courses/docker/lessons/01/slide-01.svg";
import lesson01Slide02 from "../../../assets/images/courses/docker/lessons/01/slide-02.svg";
import lesson01Slide03 from "../../../assets/images/courses/docker/lessons/01/slide-03.svg";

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
          description: `このコースでは、Dockerについて学んでいきます。

Dockerは、アプリケーションの開発を
より便利にしてくれるツールです。

Dockerを使うのがはじめての方でも大丈夫です。
まずは、身近な例を通して、Dockerがどんなものなのかを
少しずつ理解していきましょう。`,
        },
        {
          number: 2,
          heading: "ラーメン屋を開こう",
          image: lesson01Slide02,
          description: `例えば、あなたがラーメン屋を開くとします。

ラーメンを作るためには

- 食材を用意する
- 調理器具を揃える
- ガスコンロや冷蔵庫を設置する
- 水道や電気を整備する

といったものを用意しなければなりません。

お店を開くには、さまざまな準備が必要ですね。`,
        },
        {
          number: 3,
          heading: "新しいお店を開く",
          image: lesson01Slide03,
          description: `そして、ラーメン屋が大人気になり、
新しい店舗を開くことになりました。

新しい店舗でも同じ味のラーメンを作るためには
先ほどと同じように

- 食材を用意する
- 調理器具を揃える
- ガスコンロや冷蔵庫を設置する
- 水道や電気を整備する

といった準備を、もう一度行う必要があります。

店舗が増えるほど、準備も大変になります。`,
        },
      ],
    },
  ],
};
