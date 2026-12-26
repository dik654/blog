import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/** 본문 대응: migrate(토큰만 보내 다시 계산). 8,692 token, KV 131,072 byte/token, prefill 25,000 token/s, 망 대역폭은 설명용 가정이다. */
export const MODEL_MOVE_TOKENS_SHORT: ShortExplainerSpec = {
  id: "model-move-tokens",
  tag: "실행 중 이전",
  question: "옮길 때 무엇을 보낼까?",
  scenes: [
    {
      label: "옮기기",
      title: "자리를 내려고 돌던 요청을 다른 서버로 옮긴다",
      subtitle: "입력과 생성 합쳐 8,692 token",
      diagram: {
        nodes: [row("src", "원래 서버", "8,692 token 요청 처리 중", 0), row("dst", "받는 서버", "같은 요청을 이어받음", 1)],
        edges: [{ from: "src", to: "dst" }],
        pulses: [{ from: "src", to: "dst", kind: "request" }],
        highlight: ["dst"],
      },
      takeaway: "**원래 서버**를 비우려면 요청을 옮겨야 한다",
      narration: "다른 모델을 올릴 자리를 내려고 원래 서버가 돌던 요청을 받는 서버로 넘긴다.",
      mentions: ["원래 서버", "받는 서버"],
    },
    {
      label: "토큰만",
      title: "토큰만 보내고 받는 쪽이 KV를 다시 만든다",
      subtitle: "약 34.8 KB",
      diagram: {
        nodes: [row("src", "원래 서버", "8,692 token 요청 처리 중", 0), row("dst", "받는 서버", "같은 요청을 이어받음", 1), row("tok", "토큰만 보냄", "34.8 KB · 재계산 0.348초", 2, "accent")],
        edges: [{ from: "src", to: "dst" }],
        pulses: [{ from: "src", to: "dst", kind: "payload" }],
        highlight: ["tok"],
      },
      takeaway: "**토큰만 보냄**: 시간은 재계산 0.348초가 정한다",
      narration: "토큰만 보냄을 택하면 옮기는 크기는 약 34.8 KB라 전송은 짧고, 받는 서버가 KV를 다시 계산하는 0.348초가 시간을 정한다.",
      mentions: ["토큰만 보냄", "받는 서버", "0.348초"],
    },
    {
      label: "KV, 느린 망",
      title: "KV를 통째로 보내면 크기가 1.14 GB다",
      subtitle: "망 1 GB/s",
      diagram: {
        nodes: [row("src", "원래 서버", "8,692 token 요청 처리 중", 0), row("dst", "받는 서버", "같은 요청을 이어받음", 1), row("tok", "토큰만 보냄", "34.8 KB · 재계산 0.348초", 2, "accent"), row("kv", "KV를 보냄", "1.14 GB · 1 GB/s면 1.14초", 3, "warn")],
        edges: [{ from: "src", to: "dst" }],
        highlight: ["kv"],
      },
      takeaway: "1 GB/s에서는 **KV를 보냄** 쪽이 1.14초로 느리다",
      narration: "KV를 보냄을 택하면 1.14 GB라 1 GB/s 망에서 1.14초가 걸려, 재계산 0.348초의 토큰만 보냄 쪽이 빠르다.",
      mentions: ["KV를 보냄", "토큰만 보냄", "1.14초"],
    },
    {
      label: "KV, 빠른 망",
      title: "망이 빠르면 결론이 뒤집힌다",
      subtitle: "망 10 GB/s, 기준선 3.3 GB/s",
      diagram: {
        nodes: [row("src", "원래 서버", "8,692 token 요청 처리 중", 0), row("dst", "받는 서버", "같은 요청을 이어받음", 1), row("tok", "토큰만 보냄", "34.8 KB · 재계산 0.348초", 2), row("kv", "KV를 보냄", "1.14 GB · 10 GB/s면 0.114초", 3, "accent")],
        edges: [{ from: "src", to: "dst" }],
        highlight: ["kv"],
      },
      takeaway: "10 GB/s에서는 **KV를 보냄** 쪽이 0.114초로 빠르다",
      narration: "망이 10 GB/s면 KV를 보냄 쪽이 0.114초로 재계산보다 짧다. 갈리는 기준선은 3.3 GB/s다.",
      mentions: ["KV를 보냄", "0.114초"],
    },
  ],
};
