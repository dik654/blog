import type { Category } from "../types";
import { quantumArticles } from "./articles";

const quantum: Category = {
  slug: "quantum",
  name: "양자컴퓨팅",
  description: "큐비트와 간섭에서 시작해 알고리즘, 하드웨어, 오류 정정과 자원 추정으로 이어갑니다.",
  subcategories: [
    { slug: "quantum-principles", name: "원리와 알고리즘", description: "큐비트·얽힘·게이트·간섭과 이를 쓰는 알고리즘을 손으로 따라갑니다.", icon: "◈" },
    { slug: "quantum-hardware", name: "구현과 하드웨어", description: "큐비트를 만드는 방식과 성능 지표를 읽는 법을 봅니다.", icon: "◇" },
    { slug: "quantum-fault-tolerance", name: "오류 정정과 자원 추정", description: "오류를 고치며 계산하는 구조와 필요한 큐비트 수를 읽는 법을 봅니다.", icon: "◆" },
  ],
  articles: quantumArticles,
};

export default quantum;
