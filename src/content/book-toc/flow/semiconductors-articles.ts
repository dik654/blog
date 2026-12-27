import type { ArticleFlowEntry } from "./ai-articles.ts";

/** semiconductors 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `semiconductors/articles/<slug>.shorts.ts`에 둔다. */
export const SEMICONDUCTORS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "bands-and-doping": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "states" }, { target: "intrinsic" }, { target: "dopants" }, { target: "count" }, { target: "source" }, { target: "boundaries" }, { target: "handoff" }] },
  "doping-and-thermal-budget": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "profile" }, { target: "first" }, { target: "budget" }, { target: "source" }, { target: "supply" }, { target: "limits" }] },
  "interconnect-and-rc-delay": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "wire" }, { target: "delay" }, { target: "source" }, { target: "length" }, { target: "materials" }, { target: "limits" }] },
  "lithography-and-resolution": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "transfer" }, { target: "resolution" }, { target: "overlay" }, { target: "limits" }] },
  "wafer-and-planar-process": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "wafer" }, { target: "mask" }, { target: "protect" }, { target: "source" }, { target: "alternatives" }, { target: "limits" }] },
  "yield-defect-and-packaging": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "area" }, { target: "poisson" }, { target: "source" }, { target: "sensitivity" }, { target: "package" }, { target: "limits" }] },
};
