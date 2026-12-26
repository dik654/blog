// 장면 1 overview, 장면 2 dataset, 장면 3 loop, 장면 4 checkpoint, 장면 5 logging
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/training-pipeline(4권 1부 5장 5.1절). 장 흐름의 '이어 학습' 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 dataset, 3 loop, 4 checkpoint, 5 logging (공통 끝 절 제외).
 * 구체물은 자료 한 행이다. 값(ID 17·8·31, 16개씩 4번, update 120→121, ID 55, 37/69)은 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "이어 학습"], origin: { x: 222, y: 22 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tp-article",
  tag: "5.1 이어 학습",
  question: "어디서 다시 이어 받나?",
  scenes: [
    {
      label: "한 run",
      title: "한 번의 학습은 입력·상태·계보를 함께 묶는다",
      subtitle: "1절 · 네 줄 밖의 조건",
      diagram: {
        nodes: [N("req", "자료 한 행", "sample ID 41", C[0], R[0], "accent"), N("in", "입력 상태", "split·transform", C[1], R[0], "accent"), N("state", "실행 상태", "model·update", C[1], R[1], "accent"), N("trace", "계보", "환경·산출물", C[0], R[1], "base")],
        edges: [{ from: "req", to: "in" }, { from: "in", to: "state" }, { from: "state", to: "trace" }],
        pulses: [{ from: "state", to: "trace", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "in", "state"],
      },
      takeaway: "**자료 한 행**의 결과는 **입력 상태**와 **실행 상태**가 정한다",
      narration: "자료 한 행이 모델을 고치는 계산은 짧다. 그런데 결과는 data snapshot과 split, transform을 묶은 입력 상태와 model, optimizer, update clock을 담은 실행 상태에 달렸다. 환경과 산출물의 계보까지 남겨야 다시 돌렸다는 말을 확인할 수 있다.",
      mentions: ["자료 한 행", "입력 상태", "실행 상태", "계보"],
    },
    {
      label: "배치",
      title: "ID 하나가 tensor가 되기까지 담당이 셋이다",
      subtitle: "2절 · Dataset·sampler·collate",
      diagram: {
        nodes: [N("req", "자료 한 행", "ID 17·8·31", C[0], R[0], "accent"), N("smp", "Sampler", "순서·rank 결정", C[1], R[0], "accent"), N("ds", "Dataset", "ID를 x·y로", C[1], R[1], "accent"), N("col", "collate_fn", "B×T×D·mask", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "smp" }, { from: "smp", to: "ds" }, { from: "ds", to: "col" }],
        pulses: [{ from: "ds", to: "col", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "smp", "ds", "col"],
      },
      takeaway: "**Sampler**가 고르고 **Dataset**이 만들고 **collate_fn**이 묶는다",
      narration: "Sampler가 자료 한 행의 순서와 갈 rank를 정하면 Dataset이 그 ID를 input과 target으로 바꾼다. collate_fn은 여러 행의 길이를 pad로 맞춰 B×T×D tensor와 B×T mask를 만든다.",
      mentions: ["자료 한 행", "Sampler", "Dataset", "collate_fn"],
    },
    {
      label: "갱신",
      title: "batch 네 번이 update 한 번이 된다",
      subtitle: "3절 · 두 개의 시계",
      diagram: {
        nodes: [N("req", "자료 한 행", "배치에 담김", C[0], R[0], "accent"), N("micro", "micro-batch", "16개씩 4번", C[1], R[0], "accent"), N("upd", "update", "120 → 121", C[1], R[1], "accent"), N("val", "검증", "읽기만 한다", C[0], R[1], "base")],
        edges: [{ from: "req", to: "micro" }, { from: "micro", to: "upd" }, { from: "upd", to: "val" }],
        pulses: [{ from: "upd", to: "val", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "micro", "upd"],
      },
      takeaway: "**update**는 gradient를 모은 뒤 한 번, **검증**은 읽기만 한다",
      narration: "자료 한 행은 micro-batch에 담긴다. 16개씩 네 번 backward하는 동안에는 gradient만 쌓이고, 그 뒤에야 update가 120에서 121로 넘어간다. 검증은 같은 state를 읽기만 한다.",
      mentions: ["자료 한 행", "micro-batch", "update", "검증"],
    },
    {
      label: "재개",
      title: "저장한 뒤 새 process에서 다음 행을 맞춘다",
      subtitle: "4절 · best와 last",
      diagram: {
        nodes: [N("req", "자료 한 행", "다음은 ID 55", C[0], R[0], "accent"), N("best", "best", "배포할 weight", C[1], R[0], "base"), N("last", "last", "cursor·RNG까지", C[1], R[1], "accent"), N("new", "새 process", "연속 실행 대조", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "best" }, { from: "best", to: "last" }, { from: "last", to: "new" }],
        pulses: [{ from: "last", to: "new", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "last", "new"],
      },
      takeaway: "**last**를 불러온 **새 process**가 같은 다음 행을 읽어야 한다",
      narration: "배포 후보인 best와 학습을 이어 갈 last는 담는 것이 다르다. last를 새 process가 불러와 다음 자료 한 행인 ID 55와 learning rate가 연속 실행과 같으면 복원에 성공한다.",
      mentions: ["자료 한 행", "best", "last", "새 process"],
    },
    {
      label: "기록",
      title: "점수는 분모와 계보를 달고 남는다",
      subtitle: "5절 · 합산한 metric",
      diagram: {
        nodes: [N("req", "자료 한 행", "채점 대상", C[0], R[0], "accent"), N("two", "batch 두 개", "0.5 · 1.0", C[1], R[0], "base"), N("sum", "합산", "37/69≈.536", C[1], R[1], "accent"), N("runid", "run ID", "report까지 추적", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "two" }, { from: "two", to: "sum" }, { from: "sum", to: "runid" }],
        pulses: [{ from: "sum", to: "runid", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "sum", "runid"],
      },
      takeaway: "**합산**한 뒤 한 번 나눈 점수를 **run ID**에 단다",
      narration: "자료 한 행을 채점할 때는 batch accuracy를 평균내지 않는다. 32/64와 5/5인 batch 두 개는 분자와 분모를 합산해 37/69≈.536으로 적고, 그 점수는 run ID를 따라 checkpoint와 report까지 거슬러 갈 수 있어야 한다.",
      mentions: ["자료 한 행", "합산", "run ID", "batch 두 개"],
    },
  ],
};
