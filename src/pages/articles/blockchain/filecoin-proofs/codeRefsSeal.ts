import type { CodeRef } from "@/components/code/types";
import sealRs from "./codebase/rust-fil-proofs/filecoin-proofs/src/api/seal.rs?raw";

export const sealCodeRefs: Record<string, CodeRef> = {
  "seal-pc1": {
    path: "filecoin-proofs/src/api/seal.rs",
    code: sealRs,
    lang: "rust",
    highlight: [58, 207],
    annotations: [
      {
        lines: [58, 67],
        color: "sky",
        note: "seal_pre_commit_phase1이 받는 PoRepConfig, 경로, prover_id, ticket을 확인한다.",
      },
      {
        lines: [145, 176],
        color: "emerald",
        note: "BinaryMerkleTree(SHA256)로 원본 데이터의 머클 루트 comm_d를 구한다.",
      },
      {
        lines: [185, 191],
        color: "amber",
        note: "SHA256(prover_id || sector_id || ticket || comm_d)로 replica_id를 구한다.",
      },
      {
        lines: [193, 197],
        color: "violet",
        note: "replicate_phase1에서 SDR 11계층의 레이블을 만든다. CPU를 많이 쓰는 단계다.",
      },
    ],
    desc: "PC1(Pre-Commit Phase 1)은 mmap으로 원본 데이터를 읽어 원본의 머클 루트 comm_d를 구한다. 이어서 replica_id를 구하고 SDR 11계층의 레이블을 만든다.",
  },

  "seal-pc2": {
    path: "filecoin-proofs/src/api/seal.rs",
    code: sealRs,
    lang: "rust",
    highlight: [210, 312],
    annotations: [
      {
        lines: [210, 219],
        color: "sky",
        note: "seal_pre_commit_phase2가 받는 PC1 출력과 캐시·복제본 경로를 확인한다.",
      },
      {
        lines: [262, 277],
        color: "emerald",
        note: "DiskStore에서 데이터 트리인 BinaryMerkleTree를 복원한다.",
      },
      {
        lines: [292, 299],
        color: "amber",
        note: "replicate_phase2는 GPU로 TreeC와 TreeR 생성을 가속하고 복제본을 인코딩한다.",
      },
      {
        lines: [301, 308],
        color: "violet",
        note: "SHA256(comm_c || comm_r_last)로 comm_r을 구하고 p_aux와 t_aux를 저장한다.",
      },
    ],
    desc: "PC2는 PC1 출력인 레이블을 받아 TreeC(열 해시)와 TreeR(복제본 머클 트리)을 만든다. GPU로 Poseidon 해시 계산을 가속하고 comm_r = SHA256(comm_c || comm_r_last)을 계산한다.",
  },

  "seal-c2": {
    path: "filecoin-proofs/src/api/seal.rs",
    code: sealRs,
    lang: "rust",
    highlight: [590, 645],
    annotations: [
      {
        lines: [590, 605],
        color: "sky",
        note: "seal_commit_phase2가 받는 C1 출력과 prover_id, sector_id를 확인한다.",
      },
      {
        lines: [607, 608],
        color: "emerald",
        note: "seal_commit_phase2_circuit_proofs에서 Groth16 증명을 만든다.",
      },
      {
        lines: [611, 626],
        color: "amber",
        note: "NI-PoRep이면 aggregate_seal_commit_proofs로 증명을 묶는다.",
      },
      {
        lines: [630, 641],
        color: "violet",
        note: "결과를 돌려주기 전에 verify_seal로 증명이 유효한지 확인한다.",
      },
    ],
    desc: "C2(Commit Phase 2)는 Groth16 SNARK 증명을 만든다. 비대화형 PoRep(Non-Interactive PoRep)이 활성화돼 있으면 증명을 묶는다. 결과를 돌려주기 전에 verify_seal로 직접 검증한다.",
  },
};
