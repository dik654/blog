import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * testimony/the-writer-was-there 글 머리 큰 그림. 주인공은 기록 한 줄(요세푸스의 전쟁 기록) 하나다.
 * 장면 1 overview, 2 not-enough, 3 own-position, 4 split, 5 hostile-witness, 6 audience, 7 handoff.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string) => N("record", "기록 한 줄", role, C[0], R[0], "accent");
const WHO = (role: string, tone: ShortNode["tone"] = "base") => N("who", "저자", role, C[1], R[0], tone);
const FACT = N("fact", "사실", "역사 부분", C[0], R[1]);
const GRIEF = N("grief", "탄식", "글쓴이에게", C[1], R[1]);
const CLAIM = N("claim", "책임 주장", "내부 폭군들", C[0], R[2]);
const TITUS = N("titus", "티투스", "로마 사령관", C[1], R[2]);
const READ = [{ from: "who", to: "record" }, { from: "record", to: "fact" }, { from: "who", to: "grief" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-writer-there",
  tag: "역사 1장 증언",
  question: "당사자의 기록은 믿을까",
  scenes: [
    {
      label: "당사자",
      title: "기록 한 줄을 쓴 사람이 전쟁 당사자다",
      subtitle: "요세푸스의 전쟁사 서문",
      diagram: {
        nodes: [REC("유대 전쟁"), N("who", "저자", "직접 겪음", C[1], R[1], "accent")],
        edges: [{ from: "who", to: "record" }],
        zoom: { path: ["1권 사료 읽기", "증언을 읽는 법", "전쟁 당사자가 본 자리도 달라졌다"], origin: { x: 66, y: 99 } },
      },
      takeaway: "**저자**가 직접 겪었다는 것만으로 충분할까?",
      narration: "유대와 로마의 전쟁을 적은 기록 한 줄이 있다. 저자는 그 전쟁을 직접 겪은 사람이다.",
      mentions: ["기록 한 줄", "저자"],
    },
    {
      label: "두 실패",
      title: "없던 사람도 있던 사람도 틀렸다",
      subtitle: "틀린 원인은 서로 다르다",
      diagram: {
        nodes: [REC("믿을 근거?"), WHO("직접 겪음"), N("away", "없던 사람", "들은 말", C[0], R[1], "muted"), N("near", "있던 사람", "아첨·증오", C[1], R[1], "warn")],
        edges: [{ from: "who", to: "record" }, { from: "record", to: "away", dir: "none", dashed: true }, { from: "who", to: "near", dir: "none", dashed: true }],
        highlight: ["away", "near"],
      },
      takeaway: "**있던 사람**도 거짓을 적었으니 목격만으로는 모자란다",
      narration: "없던 사람은 들은 말을 모아 어긋난 이야기를 적었다. 있던 사람은 로마에 아첨하거나 유대인을 미워해 거짓을 적었다고 서문은 말한다.",
      mentions: ["없던 사람", "있던 사람"],
    },
    {
      label: "내 자리",
      title: "어느 편에 있었는지를 글머리에 적는다",
      subtitle: "서문 1절의 자기 소개",
      diagram: {
        nodes: [REC("꼬리표"), WHO("요셉·제사장", "accent"), N("jew", "처음", "로마에 맞섬", C[0], R[1]), N("rome", "그 뒤", "현장에 강제", C[1], R[1])],
        edges: [{ from: "who", to: "record" }, { from: "record", to: "jew" }, { from: "who", to: "rome" }],
        highlight: ["jew", "rome"],
      },
      takeaway: "**처음**과 **그 뒤**에 선 자리를 저자가 먼저 알린다",
      narration: "저자는 이름과 혈통, 신분을 적고 처음에는 로마와 맞서 싸웠으며 그 뒤의 일에는 있도록 강제되었다고 밝힌다.",
      mentions: ["저자", "처음", "그 뒤", "로마"],
    },
    {
      label: "나눠 읽기",
      title: "사실과 탄식을 나눠 읽어 달라고 한다",
      subtitle: "서문 4절의 요청",
      diagram: { nodes: [REC("섞여 있음"), WHO("섞였다 공개"), FACT, GRIEF], edges: READ, highlight: ["fact", "grief"] },
      takeaway: "**사실**은 역사 부분으로, **탄식**은 글쓴이에게",
      narration: "저자는 탄식이 섞인다고 미리 말한다. 끝까지 비난하려는 사람에게도 사실은 역사 부분으로, 탄식은 글쓴이에게만 돌려 달라고 한다.",
      mentions: ["사실", "탄식", "글쓴이", "저자"],
    },
    {
      label: "적장 증인",
      title: "책임을 말하며 적장 티투스를 댄다",
      subtitle: "증언이 누구에게 유리한가",
      diagram: {
        nodes: [REC("섞여 있음"), WHO("로마 쪽?", "warn"), FACT, GRIEF, CLAIM, TITUS],
        edges: [...READ, { from: "titus", to: "claim", label: "증인" }],
        highlight: ["claim", "titus"],
      },
      takeaway: "**티투스**가 적장이어도 유리한 쪽은 따로 본다",
      narration: "책임 주장의 증인은 성을 무너뜨린 티투스다. 그런데 책임이 내부로 가면 로마에 유리하고 저자도 로마 쪽에 있었다는 것이 이 글의 읽기다.",
      mentions: ["책임 주장", "티투스", "로마", "저자"],
    },
    {
      label: "겪은 독자",
      title: "거짓을 적으면 걸릴 사람이 읽는다",
      subtitle: "서문 8·12절의 장치",
      diagram: {
        nodes: [REC("섞여 있음"), WHO("감추지 않음"), FACT, GRIEF, CLAIM, TITUS, N("reader", "겪은 독자", "진실을 안다", C[0], R[3], "store"), N("range", "믿을 범위", "주장마다 다름", C[1], R[3], "accent")],
        edges: [...READ, { from: "titus", to: "claim", label: "증인" }, { from: "reader", to: "range" }],
        highlight: ["reader", "range"],
      },
      takeaway: "**겪은 독자**까지 놓고 **믿을 범위**를 정한다",
      narration: "저자는 진실을 아는 사람들에게 말하므로 자기 재난도 감추지 않겠다고 적는다. 겪은 독자는 글 바깥의 제약이고, 믿을 범위는 주장마다 다르다.",
      mentions: ["저자", "겪은 독자", "믿을 범위"],
    },
    {
      label: "숫자",
      title: "다음에는 숫자가 적힌 줄을 만난다",
      subtitle: "꼬리표 없이 전해지기 쉽다",
      diagram: {
        nodes: [REC("서술만?"), N("num", "170만", "적힌 숫자", C[1], R[0], "accent"), N("how", "만든 절차", "어떻게 셌나", C[1], R[1], "store")],
        edges: [{ from: "record", to: "num" }, { from: "num", to: "how" }],
        highlight: ["num", "how"],
      },
      takeaway: "**170만**이라는 수는 만든 절차부터 묻는다",
      narration: "사료의 기록 한 줄에는 서술만이 아니라 숫자도 있다. 다음 글은 170만이 어떤 절차로 나왔는지 적힌 드문 경우를 본다.",
      mentions: ["기록 한 줄", "170만", "절차"],
    },
  ],
};
