import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_NAMED_VALUES = {
  id: "bc-nav-named-values", tag: "7장 값의 표현", question: "서로 다른 글에서 같은 기호가 무엇을 가리킬까?",
  scenes: follow([
    {
      target: null, node: ["값의 표현", "자료의 표현", "값의 역할"],
      title: "구현 글에서 쓰는 값의 종류", subtitle: "자료의 표현 → 값의 역할",
      takeaway: "같은 그림에서 쓰인 기호도 **값의 역할**에 따라 읽는 법이 달라진다.",
      narration: "Rust 예제에서 숫자와 점, 자료를 가리키는 값이 어디에 쓰이는지 구별한다.",
      mentions: ["값의 역할"],
    },
    {
      target: "blockchain/impl-field-arithmetic", node: ["숫자 표기", "예제의 숫자", "값의 유형"],
      title: "코드에서 이 숫자는 무엇을 뜻할까?", subtitle: "예제의 숫자 → 값의 유형",
      takeaway: "Rust 예제의 **값의 유형**을 먼저 표시한다.",
      narration: "본문에서 숫자가 등장한 자리를 찾는다. 설명에 붙인 기호와 프로그램의 자료형을 대조하며 한 값이 어떤 이름으로 쓰이는지 읽는다.",
      mentions: ["값의 유형"],
    },
    {
      target: "blockchain/impl-elliptic-curve", node: ["점과 기호", "글에 나온 점", "기호의 뜻"],
      title: "그림에서 본 점은 코드에서 어떻게 보일까?", subtitle: "글에 나온 점 → 기호의 뜻",
      takeaway: "**글에 나온 점**을 예제에서 가리키는 이름과 연결한다.",
      narration: "그림과 코드에 등장하는 이름이 달라지는 곳을 표시한다. 점을 가리키는 이름과 다른 종류의 값을 가리키는 이름을 구분해 읽는다.",
      mentions: ["글에 나온 점"],
    },
    {
      target: "blockchain/impl-hash-commitment", node: ["자료의 표시", "원래 자료", "자료 식별값"],
      title: "파일 내용과 파일을 가리키는 값은 어떻게 다를까?", subtitle: "원래 자료 → 자료 식별값",
      takeaway: "**원래 자료**와 그 자료를 가리키는 값을 각각 표시한다.",
      narration: "본문의 표에서 어떤 칸이 자료를 담고 어느 칸이 식별값을 담는지 찾는다. 자료가 여러 건인 경우 전체를 가리키는 표시도 짚어 본다.",
      mentions: ["원래 자료"],
    },
  ], fromParent(["2권 이더리움", "3부 증명 읽기", "7장 값의 표현"], 1), "그림과 Rust 코드의 표기"),
} satisfies ShortExplainerSpec;
