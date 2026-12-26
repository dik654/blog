import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/training-pipeline의 절 머리 흐름 그림. 값은 모두 해당 절 본문의 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const TP_DATASET: ShortExplainerSpec = {
  id: "tp-data",
  tag: "2절 배치 조립",
  question: "배치는 누가 만드나?",
  scenes: [
    {
      label: "순서",
      title: "sampler가 먼저 ID와 rank를 정한다",
      subtitle: "무엇을 어느 순서로",
      diagram: {
        nodes: [N("req", "자료 한 행", "ID 하나", C[0], R[0], "accent"), N("ids", "sample ID", "17·8·31", C[1], R[1], "base"), N("smp", "Sampler", "순서·rank 결정", C[1], R[0], "accent")],
        edges: [{ from: "req", to: "ids" }, { from: "ids", to: "smp" }],
        pulses: [{ from: "ids", to: "smp", kind: "request" }],
        highlight: ["req", "smp"],
      },
      takeaway: "**Sampler**가 어느 행을 언제 보낼지 정한다",
      narration: "Sampler는 자료 한 행의 ID를 어떤 순서로, 어느 rank에 보낼지 정한다. 예로 ID 17·8·31을 고른다.",
      mentions: ["자료 한 행", "Sampler"],
    },
    {
      label: "한 행",
      title: "Dataset은 ID 하나를 예제 하나로 바꾼다",
      subtitle: "x·y와 metadata",
      diagram: {
        nodes: [N("req", "자료 한 행", "ID 하나", C[0], R[0], "accent"), N("smp", "Sampler", "순서·rank 결정", C[1], R[0], "base"), N("ds", "Dataset", "ID를 x·y로", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "smp" }, { from: "smp", to: "ds" }],
        pulses: [{ from: "smp", to: "ds", kind: "request" }],
        highlight: ["req", "ds"],
      },
      takeaway: "**Dataset**은 ID를 입력과 목표로 바꾼다",
      narration: "Dataset은 받은 ID마다 input, target, metadata를 만든다. split 전체를 보는 scaler는 여기서 fit하지 않는다.",
      mentions: ["Dataset"],
    },
    {
      label: "묶음",
      title: "collate_fn이 길이를 맞춰 묶는다",
      subtitle: "pad와 mask",
      diagram: {
        nodes: [N("req", "자료 한 행", "ID 하나", C[0], R[0], "accent"), N("smp", "Sampler", "순서·rank 결정", C[1], R[0], "base"), N("ds", "Dataset", "ID를 x·y로", C[1], R[1], "base"), N("col", "collate_fn", "B×T×D·mask", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "smp" }, { from: "smp", to: "ds" }, { from: "ds", to: "col" }],
        pulses: [{ from: "ds", to: "col", kind: "request" }],
        highlight: ["req", "col"],
      },
      takeaway: "**collate_fn**이 여러 행을 tensor와 mask로 묶는다",
      narration: "collate_fn은 여러 행을 stack하고 pad해 B×T×D tensor와 B×T 크기의 validity mask를 만든다.",
      mentions: ["collate_fn"],
    },
    {
      label: "대기",
      title: "GPU가 기다린 시간을 따로 잰다",
      subtitle: "대기와 계산의 분리",
      diagram: {
        nodes: [N("req", "자료 한 행", "배치 준비", C[0], R[0], "accent"), N("smp", "Sampler", "순서·rank 결정", C[1], R[0], "base"), N("ds", "Dataset", "ID를 x·y로", C[1], R[1], "base"), N("col", "collate_fn", "B×T×D·mask", C[0], R[1], "base"), N("wait", "대기 비율", "t_wait / t_step", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "smp" }, { from: "smp", to: "ds" }, { from: "ds", to: "col" }, { from: "col", to: "wait" }],
        pulses: [{ from: "col", to: "wait", kind: "request" }],
        highlight: ["req", "wait"],
      },
      takeaway: "**대기 비율**이 크면 input 경로부터 살핀다",
      narration: "한 step을 batch 대기와 device 계산으로 나눠 대기 비율을 잰다. 대기 비율이 큰데 accelerator가 놀면 model보다 input 경로를 먼저 손본다.",
      mentions: ["대기 비율"],
    },
  ],
};

export const TP_LOOP: ShortExplainerSpec = {
  id: "tp-loop",
  tag: "3절 두 시계",
  question: "언제 갱신하나?",
  scenes: [
    {
      label: "누적",
      title: "micro-batch마다 gradient를 쌓기만 한다",
      subtitle: "optimizer는 정지",
      diagram: {
        nodes: [N("req", "자료 한 행", "16개 중 하나", C[0], R[0], "accent"), N("grad", "누적 중", "optimizer 정지", C[1], R[1], "base"), N("micro", "micro-batch", "16개씩 4번", C[1], R[0], "accent")],
        edges: [{ from: "req", to: "grad" }, { from: "grad", to: "micro" }],
        pulses: [{ from: "grad", to: "micro", kind: "request" }],
        highlight: ["req", "micro"],
      },
      takeaway: "**micro-batch** 네 번 동안 gradient만 쌓인다",
      narration: "자료 한 행이 든 micro-batch 16개를 forward·backward한다. A=4번이 끝나기 전에는 gradient만 쌓인다.",
      mentions: ["자료 한 행", "micro-batch"],
    },
    {
      label: "크기 복원",
      title: "clip 전에 loss scale을 걷어 낸다",
      subtitle: "AMP의 순서",
      diagram: {
        nodes: [N("req", "자료 한 행", "16개 중 하나", C[0], R[0], "accent"), N("micro", "micro-batch", "16개씩 4번", C[1], R[0], "base"), N("unscale", "unscale", "s로 나눈 뒤 clip", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "micro" }, { from: "micro", to: "unscale" }],
        pulses: [{ from: "micro", to: "unscale", kind: "request" }],
        highlight: ["req", "unscale"],
      },
      takeaway: "**unscale** 다음에 clip해야 threshold가 뜻을 지킨다",
      narration: "AMP에서는 loss를 s배 해 backward한 뒤, optimizer가 쓰기 전에 unscale로 s를 나눈다. clip은 그 뒤에 한다.",
      mentions: ["unscale"],
    },
    {
      label: "갱신",
      title: "그다음에야 update가 한 칸 간다",
      subtitle: "16 × 4 × 8",
      diagram: {
        nodes: [N("req", "자료 한 행", "512개의 하나", C[0], R[0], "accent"), N("micro", "micro-batch", "16개씩 4번", C[1], R[0], "base"), N("unscale", "unscale", "s로 나눈 뒤 clip", C[1], R[1], "base"), N("upd", "update", "명목 512개", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "micro" }, { from: "micro", to: "unscale" }, { from: "unscale", to: "upd" }],
        pulses: [{ from: "unscale", to: "upd", kind: "request" }],
        highlight: ["req", "upd"],
      },
      takeaway: "**update** 한 번이 512개의 평균 gradient를 반영한다",
      narration: "rank 8개를 합치면 update 한 번에 명목상 512개가 반영된다. scheduler를 update 기준으로 정했다면 이때 한 번 움직인다.",
      mentions: ["update"],
    },
    {
      label: "검증",
      title: "검증은 같은 state를 읽기만 한다",
      subtitle: "eval과 inference_mode",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증의 행", C[0], R[0], "accent"), N("micro", "micro-batch", "16개씩 4번", C[1], R[0], "base"), N("unscale", "unscale", "s로 나눈 뒤 clip", C[1], R[1], "base"), N("upd", "update", "명목 512개", C[0], R[1], "base"), N("val", "검증", "갱신 없음", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "micro" }, { from: "micro", to: "unscale" }, { from: "unscale", to: "upd" }, { from: "upd", to: "val" }],
        pulses: [{ from: "upd", to: "val", kind: "request" }],
        highlight: ["req", "val"],
      },
      takeaway: "**검증**에서는 weight도 optimizer도 바뀌지 않는다",
      narration: "검증은 model.eval과 inference_mode 아래에서 prediction과 metric만 계산한다. 두 설정은 서로를 대신하지 않는다.",
      mentions: ["검증"],
    },
  ],
};

export const TP_CKPT: ShortExplainerSpec = {
  id: "tp-ckpt",
  tag: "4절 저장과 재개",
  question: "무엇을 저장하나?",
  scenes: [
    {
      label: "두 벌",
      title: "배포 후보와 복구 지점을 따로 둔다",
      subtitle: "best와 last",
      diagram: {
        nodes: [N("req", "자료 한 행", "배운 흔적", C[0], R[0], "accent"), N("best", "best", "배포할 weight", C[1], R[0], "accent"), N("last", "last", "cursor·RNG까지", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "best" }, { from: "best", to: "last" }],
        pulses: [{ from: "best", to: "last", kind: "request" }],
        highlight: ["req", "best", "last"],
      },
      takeaway: "**best**는 배포용, **last**는 이어 학습용이다",
      narration: "자료 한 행들이 남긴 상태를 두 벌로 저장한다. best에는 weight와 전처리를, last에는 optimizer, scheduler, sampler cursor, RNG까지 담는다.",
      mentions: ["자료 한 행", "best", "last"],
    },
    {
      label: "저장",
      title: "다 쓴 파일만 이름을 바꿔 공개한다",
      subtitle: "임시 경로와 rename",
      diagram: {
        nodes: [N("req", "자료 한 행", "배운 흔적", C[0], R[0], "accent"), N("best", "best", "배포할 weight", C[1], R[0], "base"), N("last", "last", "cursor·RNG까지", C[1], R[1], "base"), N("ren", "rename", "checksum 확인 뒤", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "best" }, { from: "best", to: "last" }, { from: "last", to: "ren" }],
        pulses: [{ from: "last", to: "ren", kind: "request" }],
        highlight: ["req", "ren"],
      },
      takeaway: "**rename** 전의 반쪽 파일은 공개되지 않는다",
      narration: "임시 경로에 모두 쓰고 flush와 checksum을 확인한 뒤 atomic rename한다. 믿을 수 없는 pickle 파일은 받지 않는다.",
      mentions: ["rename"],
    },
    {
      label: "재개",
      title: "새 process가 불러 이어 돌린다",
      subtitle: "K=3, M=2 (가정)",
      diagram: {
        nodes: [N("req", "자료 한 행", "다음 행", C[0], R[0], "accent"), N("best", "best", "배포할 weight", C[1], R[0], "base"), N("last", "last", "cursor·RNG까지", C[1], R[1], "base"), N("ren", "rename", "checksum 확인 뒤", C[0], R[1], "base"), N("new", "새 process", "update 4·5", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "best" }, { from: "best", to: "last" }, { from: "last", to: "ren" }, { from: "ren", to: "new" }],
        pulses: [{ from: "ren", to: "new", kind: "request" }],
        highlight: ["req", "new"],
      },
      takeaway: "**새 process**가 update 4·5를 이어 간다",
      narration: "process를 완전히 끝낸 뒤 새 process가 last를 불러 M=2번 더 update한다.",
      mentions: ["새 process", "last"],
    },
    {
      label: "대조",
      title: "끊지 않은 실행과 나란히 비교한다",
      subtitle: "같은 ID·LR·loss",
      diagram: {
        nodes: [N("req", "자료 한 행", "다음 행", C[0], R[0], "accent"), N("best", "best", "배포할 weight", C[1], R[0], "base"), N("last", "last", "cursor·RNG까지", C[1], R[1], "base"), N("ren", "rename", "checksum 확인 뒤", C[0], R[1], "base"), N("new", "새 process", "update 4·5", C[0], R[2], "base"), N("cmp", "대조", "허용 오차 안", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "best" }, { from: "best", to: "last" }, { from: "last", to: "ren" }, { from: "ren", to: "new" }, { from: "new", to: "cmp" }],
        pulses: [{ from: "new", to: "cmp", kind: "request" }],
        highlight: ["req", "cmp"],
      },
      takeaway: "**대조**가 맞아야 재개가 된다고 말한다",
      narration: "연속 실행과 sample ID 순서, learning rate, loss, 최종 parameter를 대조한다. 파일이 있다는 것만으로는 복구의 증거가 아니다.",
      mentions: ["대조"],
    },
  ],
};

export const TP_LOG: ShortExplainerSpec = {
  id: "tp-log",
  tag: "5절 점수 기록",
  question: "점수는 어디서 왔나?",
  scenes: [
    {
      label: "batch 값",
      title: "accuracy를 낸 batch 두 개는 크기가 다르다",
      subtitle: "64개와 5개",
      diagram: {
        nodes: [N("req", "자료 한 행", "채점 칸 하나", C[0], R[0], "accent"), N("small", "작은 batch", "5개 중 5개", C[1], R[1], "base"), N("two", "batch 두 개", "0.5 · 1.0", C[1], R[0], "accent")],
        edges: [{ from: "req", to: "small" }, { from: "small", to: "two" }],
        pulses: [{ from: "small", to: "two", kind: "request" }],
        highlight: ["req", "two"],
      },
      takeaway: "**batch 두 개**의 크기가 다르면 평균의 뜻이 달라진다",
      narration: "자료 한 행이 칸 하나다. 64개 중 32개를 맞힌 batch와 5개를 모두 맞힌 batch 두 개가 있다.",
      mentions: ["자료 한 행", "batch 두 개"],
    },
    {
      label: "합산",
      title: "분자와 분모를 모아 한 번 나눈다",
      subtitle: "(32+5)/(64+5)",
      diagram: {
        nodes: [N("req", "자료 한 행", "채점 칸 하나", C[0], R[0], "accent"), N("two", "batch 두 개", "0.5 · 1.0", C[1], R[0], "base"), N("sum", "합산", "37/69≈.536", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "two" }, { from: "two", to: "sum" }],
        pulses: [{ from: "two", to: "sum", kind: "request" }],
        highlight: ["req", "sum"],
      },
      takeaway: "**합산**한 값은 단순 평균 .75와 다르다",
      narration: "맞힌 수와 sample 수를 각각 합산한 뒤 나누면 37/69≈.536이다. 단순 평균 .75는 크기 5인 batch를 과하게 싣는다.",
      mentions: ["합산"],
    },
    {
      label: "함께 기록",
      title: "품질과 system 값을 같은 시계에 둔다",
      subtitle: "LR·scale·대기",
      diagram: {
        nodes: [N("req", "자료 한 행", "채점 칸 하나", C[0], R[0], "accent"), N("two", "batch 두 개", "0.5 · 1.0", C[1], R[0], "base"), N("sum", "합산", "37/69≈.536", C[1], R[1], "base"), N("sys", "같은 시계", "LR·대기·memory", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "two" }, { from: "two", to: "sum" }, { from: "sum", to: "sys" }],
        pulses: [{ from: "sum", to: "sys", kind: "request" }],
        highlight: ["req", "sys"],
      },
      takeaway: "품질과 system 값을 **같은 시계**의 update에 맞춘다",
      narration: "learning rate, gradient norm, AMP scale, data wait를 같은 optimizer update 시계에 맞춰 적어야 optimization 문제와 input 부족을 가른다.",
      mentions: ["같은 시계"],
    },
    {
      label: "거슬러",
      title: "점수에서 만든 조건까지 거슬러 간다",
      subtitle: "run ID의 계보",
      diagram: {
        nodes: [N("req", "자료 한 행", "채점 칸 하나", C[0], R[0], "accent"), N("two", "batch 두 개", "0.5 · 1.0", C[1], R[0], "base"), N("sum", "합산", "37/69≈.536", C[1], R[1], "base"), N("sys", "같은 시계", "LR·대기·memory", C[0], R[1], "base"), N("runid", "run ID", "data·report 연결", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "two" }, { from: "two", to: "sum" }, { from: "sum", to: "sys" }, { from: "sys", to: "runid" }],
        pulses: [{ from: "sys", to: "runid", kind: "request" }],
        highlight: ["req", "runid"],
      },
      takeaway: "**run ID**가 점수와 data·code·checkpoint를 잇는다",
      narration: "run ID에서 code revision, data snapshot, config, checkpoint, evaluation report까지 따라갈 수 있어야 한다.",
      mentions: ["run ID"],
    },
  ],
};
