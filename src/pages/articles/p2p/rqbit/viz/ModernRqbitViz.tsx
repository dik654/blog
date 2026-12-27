import { motion, useReducedMotion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const PIPELINE_STEPS = [
  {
    label: "후보 주소는 peer queue에만 넣음",
    body: "트래커와 DHT에서 얻은 주소로 연결해 보고 받은 바이트도 확인해야 한다.",
  },
  {
    label: "Handshake·bitfield·unchoke를 통과",
    body: "info_hash가 같고 필요한 조각을 가진 피어에게서 전송을 허용받으면 요청할 수 있다.",
  },
  {
    label: "PieceTracker가 piece 1의 owner를 정함",
    body: "평균의 10배 이상 지난 조각을 먼저 살핀다. 다음으로 스트림이 곧 읽을 조각과 일반 대기열을 보고 그래도 없으면 3배 기준을 적용한다.",
  },
  {
    label: "16 KiB chunk를 disk에 쓰고 piece를 완성",
    body: "블록을 다 받아도 바로 보유 상태가 되지는 않는다. 진행 목록에서 뺀 뒤 저장소에서 읽은 한 조각의 해시를 구한다.",
  },
  {
    label: "Hash가 맞으면 stream을 깨우고 HAVE 전송",
    body: "해시가 다르면 조각을 대기열로 돌리고 현재 피어와 연결을 끊는다. 확인한 바이트만 읽을 수 있다.",
  },
] as const;

const NODES = [
  { x: 62, title: "후보", sub: "IP : port", color: "#d97706" },
  { x: 172, title: "live peer", sub: "bitfield", color: "#0284c7" },
  { x: 282, title: "owner", sub: "piece 1", color: "#7c3aed" },
  { x: 392, title: "storage", sub: "chunks", color: "#db2777" },
  { x: 502, title: "verified", sub: "HAVE + wake", color: "#059669" },
] as const;

export function RqbitPipelineViz() {
  const reduced = useReducedMotion();
  return (
    <StepViz steps={PIPELINE_STEPS}>
      {(step) => (
        <svg viewBox="0 0 570 220" role="img" aria-label="rqbit peer 후보에서 verified piece까지">
          <defs>
            <marker id="rqbit-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0 0L7 3.5L0 7Z" fill="#94a3b8" />
            </marker>
          </defs>
          <text x="285" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
            rqbit 9.0.1 · 700 KiB 토렌트의 1번 조각
          </text>
          {NODES.slice(0, -1).map((node, index) => (
            <motion.line
              key={node.title}
              x1={node.x + 42}
              y1="92"
              x2={NODES[index + 1].x - 49}
              y2="92"
              stroke="#94a3b8"
              strokeWidth="1.2"
              markerEnd="url(#rqbit-arrow)"
              initial={false}
              animate={{ opacity: step > index ? 1 : 0.18, pathLength: step > index ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
            />
          ))}
          {NODES.map((node, index) => {
            const active = index === step;
            return (
              <motion.g
                key={node.title}
                initial={false}
                animate={{ opacity: index <= step ? 1 : 0.28, scale: active ? 1.04 : 1 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
                style={{ transformOrigin: `${node.x}px 92px` }}
              >
                <rect x={node.x - 42} y="60" width="84" height="64" rx="13" fill={`${node.color}16`} stroke={node.color} strokeWidth={active ? 1.25 : 1} />
                <text x={node.x} y="87" textAnchor="middle" fontSize="11" fontWeight="700" fill={node.color}>{node.title}</text>
                <text x={node.x} y="106" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity="0.65">{node.sub}</text>
              </motion.g>
            );
          })}
          <rect x="20" y="153" width="530" height="42" rx="10" fill="var(--muted)" opacity="0.58" />
          <text x="36" y="171" fontSize="10" fontWeight="700" fill={NODES[step].color}>지금 state가 증명하는 것</text>
          <text x="36" y="187" fontSize="10.5" fill="currentColor">
            {[
              "이 주소에 연결을 시도할 수 있음",
              "같은 torrent를 말하는 연결이 있고 piece 목록을 받음",
              "이 시점의 piece 1 작업 주체가 한 peer로 정해짐",
              "piece 1의 모든 chunk가 storage에 놓였음 · hash는 아직",
              "piece 1 byte가 metainfo hash와 같아 읽기·업로드 가능",
            ][step]}
          </text>
        </svg>
      )}
    </StepViz>
  );
}

const RANGE_STEPS = [
  {
    label: "400 KiB에서 200 KiB를 읽고 싶음",
    body: "600 KiB 직전의 바이트는 위치 614,399에 있다. 끝 위치를 그대로 나누면 조각 경계에서 하나를 더 셀 수 있다.",
  },
  {
    label: "Piece 1은 준비됐지만 piece 2는 없음",
    body: "FileStream은 1번 조각에서 요청한 112 KiB를 먼저 읽는다. 다음 읽기 때 깨울 대상을 등록하고 Pending을 돌려준다.",
  },
  {
    label: "Piece 2 hash 성공이 stream을 깨움",
    body: "on_piece_completed가 스트림을 깨운다. 다시 읽기를 요청해 남은 88 KiB를 받으면 총 200 KiB를 채운다.",
  },
] as const;

export function RqbitRangeViz() {
  const reduced = useReducedMotion();
  return (
    <StepViz steps={RANGE_STEPS}>
      {(step) => (
        <svg viewBox="0 0 570 235" role="img" aria-label="rqbit range stream이 검증된 piece를 기다리는 과정">
          <text x="28" y="25" fontSize="12" fontWeight="700" fill="currentColor">파일 byte 좌표 · 요청 [400, 600) KiB</text>
          {[
            { x: 28, w: 184, label: "piece 0", range: "[0, 256)", need: false },
            { x: 216, w: 184, label: "piece 1", range: "[256, 512)", need: true },
            { x: 404, w: 138, label: "piece 2", range: "[512, 700)", need: true },
          ].map((piece, index) => {
            const ready = index === 1 || (index === 2 && step === 2);
            const color = !piece.need ? "#64748b" : ready ? "#059669" : "#d97706";
            return (
              <g key={piece.label}>
                <rect x={piece.x} y="48" width={piece.w} height="58" rx="10" fill={`${color}16`} stroke={color} strokeWidth={piece.need ? 2 : 1.2} />
                <text x={piece.x + piece.w / 2} y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill={color}>{piece.label}</text>
                <text x={piece.x + piece.w / 2} y="91" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">{piece.range} KiB · {piece.need ? (ready ? "verified" : "waiting") : "not needed"}</text>
              </g>
            );
          })}
          <motion.rect
            x="322"
            y="119"
            width="146"
            height="12"
            rx="6"
            fill="#4f46e5"
            initial={false}
            animate={{ opacity: step === 0 ? 0.4 : 0.9, scaleX: step === 1 ? 0.56 : 1 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            style={{ transformOrigin: "322px 125px" }}
          />
          <text x="395" y="148" textAnchor="middle" fontSize="10" fill="#4f46e5">요청 구간 [400, 600) KiB</text>
          <rect x="28" y="169" width="514" height="42" rx="10" fill="var(--muted)" opacity="0.58" />
          <text x="44" y="187" fontSize="10" fontWeight="700" fill={step === 1 ? "#d97706" : "#059669"}>{step === 1 ? "Poll::Pending" : step === 2 ? "Wake → Poll::Ready" : "필요 pieces 계산"}</text>
          <text x="44" y="202" fontSize="10.5" fill="currentColor">
            {step === 0 ? "first=1 · last=2 · 두 piece가 필요" : step === 1 ? "piece 2가 아직 have=false라 waker를 등록" : "piece 2 completion 뒤 남은 88 KiB를 읽어 response 완성"}
          </text>
        </svg>
      )}
    </StepViz>
  );
}
