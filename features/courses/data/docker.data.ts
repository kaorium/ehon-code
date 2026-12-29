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
          description: `このコースでは、Dockerについて学んでいきます。

Dockerは、アプリケーションの開発を
より便利にしてくれるツールです。

はじめて聞く名前でも大丈夫です。
まずは、Dockerがどんなものなのか、身近な例を通して少しずつ学んでいきましょう。`,
        },
        {
          number: 2,
          heading: "Dockerがない世界",
          image: lesson01Slide02,
          description: `例えば、あなたがラーメン屋を開くとします。

ラーメン屋を開くには、以下の準備が必要になります。
- 食材を用意する
- 調理器具を揃える
- ガスコンロや冷蔵庫を設置する
- 水道や電気を整備する

これらの準備がすべて整うと、ようやくラーメン屋を開くことができます。

では、別の場所にもう一つラーメン屋を開くことになったらどうでしょうか？`,
        },
        {
          number: 3,
          heading: "Dockerがない世界",
          image: lesson01Slide02,
          description: `新しく別の場所にラーメン屋を開く場合も、同じような準備をする必要があります。
          
お店を開くたびに、毎回これだけの準備をするのは大変ですよね。

もし、ラーメン屋に必要なものをひとまとめにして、
別の場所でもすぐにお店を開けるとしたら、とても便利だと思いませんか？

実は、Dockerもこれに似た仕組みを持っています。`,
        },
        {
          number: 4,
          heading: "Dockerがない世界",
          image: lesson01Slide02,
          description: `そこで、必要な設備をまとめたキッチンカーを用意する。`,
        },
      ],
    },
  ],
};
