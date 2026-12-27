import { P2P_BOOK_FLOW_SHORT } from "./p2p/book.shorts.ts";
import { P2P_START_FLOW_SHORT } from "./p2p/volume-start.shorts.ts";
import { P2P_GET_FLOW_SHORT } from "./p2p/volume-get.shorts.ts";
import { P2P_FIND_FLOW_SHORT } from "./p2p/part-find.shorts.ts";
import { P2P_CONNECT_FLOW_SHORT } from "./p2p/part-connect.shorts.ts";
import { P2P_STACK_FLOW_SHORT } from "./p2p/part-stack.shorts.ts";
import { P2P_DATA_FLOW_SHORT } from "./p2p/part-data.shorts.ts";
import { P2P_NEAR_FLOW_SHORT } from "./p2p/chapter-near.shorts.ts";
import { P2P_RECORD_FLOW_SHORT } from "./p2p/chapter-record.shorts.ts";
import { P2P_LINK_FLOW_SHORT } from "./p2p/chapter-link.shorts.ts";
import { P2P_NAME_FLOW_SHORT } from "./p2p/chapter-name.shorts.ts";
import { P2P_PEER_FLOW_SHORT } from "./p2p/chapter-peer.shorts.ts";
import { P2P_STREAMS_FLOW_SHORT } from "./p2p/chapter-streams.shorts.ts";
import { P2P_FETCH_FLOW_SHORT } from "./p2p/chapter-fetch.shorts.ts";
import { P2P_ACCEPT_FLOW_SHORT } from "./p2p/chapter-accept.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** P2P 20편을 피어 발견에서 파일 조각 수신과 검증까지 연결한다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "p2p",
    spec: P2P_BOOK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-start" },
      { target: "pp-get" },
    ],
  },
  {
    layer: "volume",
    id: "pp-start",
    spec: P2P_START_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-find" },
      { target: "pp-connect" },
    ],
  },
  {
    layer: "volume",
    id: "pp-get",
    spec: P2P_GET_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-stack" },
      { target: "pp-data" },
    ],
  },
  {
    layer: "part",
    id: "pp-find",
    spec: P2P_FIND_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-near" },
      { target: "pp-record" },
    ],
  },
  {
    layer: "part",
    id: "pp-connect",
    spec: P2P_CONNECT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-link" },
      { target: "pp-name" },
    ],
  },
  {
    layer: "part",
    id: "pp-stack",
    spec: P2P_STACK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-peer" },
      { target: "pp-streams" },
    ],
  },
  {
    layer: "part",
    id: "pp-data",
    spec: P2P_DATA_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pp-fetch" },
      { target: "pp-accept" },
    ],
  },
  {
    layer: "chapter",
    id: "pp-near",
    spec: P2P_NEAR_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "kademlia", position: { input: "거리 13", label: "연락처 거리", output: "거리 구간 4" } },
      { target: "kad-lookup", position: { input: "거리 40·52·77", label: "후보 갱신", output: "3·11·18·40 순서" } },
      { target: "dht-security", position: { input: "서로 다른 ID 40개", label: "신뢰 점검", output: "연락처의 독립성 확인" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-record",
    spec: P2P_RECORD_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "discv4", position: { input: "연락처 16개", label: "discv4", output: "12개와 4개로 수신" } },
      { target: "discv5", position: { input: "노드 기록 16개", label: "discv5", output: "나뉜 응답 확인" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-link",
    spec: P2P_LINK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "nat-traversal", position: { input: "외부에서 본 주소", label: "경로 선택", output: "왕복을 확인한 경로" } },
      { target: "tls-fundamentals", position: { input: "상대 확인 요청", label: "TLS 연결", output: "보호된 통신" } },
      { target: "quic-fundamentals", position: { input: "스트림 0의 빈 구간", label: "QUIC 전송", output: "스트림 4 먼저 전달" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-name",
    spec: P2P_NAME_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gossip-fundamentals", position: { input: "소식 번호 m42", label: "소식 전파", output: "누락된 소식 요청" } },
      { target: "content-addressing", position: { input: "원문 hello", label: "내용 주소", output: "내용을 가리키는 CID" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-peer",
    spec: P2P_PEER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "libp2p", position: { input: "밥의 주소", label: "연결 관리", output: "연결 42의 응답" } },
      { target: "libp2p-noise", position: { input: "TCP 연결", label: "Noise", output: "확인한 상대 ID" } },
      { target: "libp2p-tcp", position: { input: "소켓 연결 28.4ms", label: "TCP 준비", output: "사용 준비 49.4ms" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-streams",
    spec: P2P_STREAMS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "libp2p-yamux", position: { input: "보호된 연결 하나", label: "Yamux", output: "스트림 1과 3" } },
      { target: "libp2p-quic", position: { input: "밥의 전송 주소", label: "QUIC 연결", output: "인증과 스트림" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-fetch",
    spec: P2P_FETCH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "libp2p-gossipsub", position: { input: "보고서 버전과 CID", label: "공지 확인", output: "필요한 블록의 이름" } },
      { target: "kubo", position: { input: "루트 CID A", label: "블록 수신", output: "A·B·C 확인과 보존" } },
    ],
  },
  {
    layer: "chapter",
    id: "pp-accept",
    spec: P2P_ACCEPT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "bittorrent", position: { input: "16 KiB 블록 16개", label: "조각 검증", output: "첫 256 KiB 확인" } },
      { target: "rqbit", position: { input: "400 KiB부터 200 KiB", label: "구간 읽기", output: "조각 1과 2 검증" } },
      { target: "iroh", position: { input: "상대 ID와 예상 해시 H", label: "Iroh", output: "요청 권한과 내용 확인" } },
    ],
  },
];

export const P2P_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
