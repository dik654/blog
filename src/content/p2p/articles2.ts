import type { Article } from "../types";

export const p2pArticles2: Article[] = [
  /* ── IPFS / Content Addressing ── */
  {
    slug: "kubo",
    title: "Kubo가 CID로 블록을 받아 보관하는 과정",
    subcategory: "p2p-ipfs",
    sections: [
      { id: "overview", title: "밥이 CID A만 알고도 보고서를 받을 수 있을까?" },
      { id: "routing-bitswap", title: "첫 후보가 답하지 않으면 같은 CID로 다시 요청한다" },
      { id: "pinning-gc", title: "재귀 고정을 풀면 블록을 바로 지울까?" },
      { id: "release", title: "HTTP 200을 받은 뒤 어떤 내용을 확인해야 할까?" },
    ],
    component: () => import("@/pages/articles/p2p/kubo"),
  },

  /* ── libp2p ── */
  {
    slug: "libp2p",
    title: "rust-libp2p로 밥에게 핑 한 번 보내기",
    subcategory: "p2p-libp2p",
    sections: [
      { id: "overview", title: "밥의 주소에서 핑 응답까지 어떤 단계가 필요할까?" },
      { id: "transport-trait", title: "주소를 받아 실제 연결을 시작하는 시점" },
      { id: "swarm-loop", title: "Swarm은 핑 요청과 결과를 어떻게 전달할까?" },
      { id: "behaviour-trait", title: "여러 상대에 걸친 요청은 NetworkBehaviour가 관리한다" },
      { id: "handler-trait", title: "연결 42의 하위 스트림은 ConnectionHandler가 맡는다" },
      { id: "connection-poll", title: "응답까지 걸린 100ms를 여섯 단계로 나눠 본다" },
    ],
    component: () => import("@/pages/articles/p2p/libp2p"),
  },
  {
    slug: "libp2p-tcp",
    title: "libp2p에서 TCP 연결을 준비하는 시간",
    subcategory: "p2p-libp2p",
    sections: [
      { id: "overview", title: "TCP가 연결되면 바로 핑을 보낼 수 있을까?" },
      { id: "socket-creation", title: "소켓 설정에 따라 대기 시간과 자원 사용이 달라진다" },
      { id: "dial-listen", title: "포트 0은 왜 수신할 때만 쓸 수 있을까?" },
      { id: "upgrade-chain", title: "TCP 연결 28.4ms와 사용 준비 49.4ms의 차이" },
    ],
    component: () => import("@/pages/articles/p2p/libp2p-tcp"),
  },
  {
    slug: "libp2p-quic",
    title: "rust-libp2p QUIC으로 밥에게 보고서를 요청하는 과정",
    subcategory: "p2p-libp2p",
    sections: [
      { id: "overview", title: "UDP 주소 하나로 어떻게 밥과 여러 통신을 주고받을까?" },
      { id: "identity-stream", title: "인증서로 확인한 PeerId는 밥의 ID와 같을까?" },
      { id: "hole-punching", title: "직접 연결과 중계 중 어느 경로를 쓸까?" },
      { id: "release", title: "지금 더 보낼 수 있는 양은 세 한도 중 가장 작다" },
    ],
    component: () => import("@/pages/articles/p2p/libp2p-quic"),
  },
  {
    slug: "libp2p-noise",
    title: "libp2p Noise로 상대의 PeerId를 확인하는 과정",
    subcategory: "p2p-libp2p",
    sections: [
      { id: "overview", title: "TCP로 연결한 상대가 밥인지 어떻게 확인할까?" },
      { id: "keypair-signing", title: "서명으로 확인한 PeerId를 밥의 ID와 대조한다" },
      { id: "handshake-flow", title: "XX에서 메시지 세 개로 양쪽 신원을 확인하는 순서" },
      { id: "finish-verify", title: "연결을 넘기기 전 검증과 프레임 길이 제한" },
    ],
    component: () => import("@/pages/articles/p2p/libp2p-noise"),
  },
  {
    slug: "libp2p-yamux",
    title: "rust-libp2p Yamux가 연결 하나를 여러 스트림으로 나누는 방법",
    subcategory: "p2p-libp2p",
    sections: [
      { id: "overview", title: "보고서와 확인 응답을 한 연결로 주고받는 방법" },
      { id: "stream-open", title: "SYN으로 스트림을 열고 ACK로 수락을 알린다" },
      { id: "stream-credit", title: "밥이 얼마나 읽어야 앨리스가 더 보낼 수 있을까?" },
      { id: "connection-poll", title: "스트림 1이 멈춰도 스트림 3은 언제 계속 갈 수 있을까?" },
      { id: "release", title: "RST가 닫는 범위와 연결 전체가 닫히는 경우" },
    ],
    component: () => import("@/pages/articles/p2p/libp2p-yamux"),
  },
  {
    slug: "libp2p-gossipsub",
    title: "GossipSub에서 보고서 공지가 퍼지는 과정",
    subcategory: "p2p-libp2p",
    sections: [
      { id: "overview", title: "급여 보고서를 받을 수 있다는 소식은 어떻게 퍼질까?" },
      { id: "publish-heartbeat", title: "발행된 공지는 누구의 대기열에 들어갈까?" },
      { id: "peer-scoring", title: "같은 밥에게도 앨리스와 캐럴이 매기는 점수가 다르다" },
      { id: "release", title: "형식과 서명이 맞으면 바로 전달해도 될까?" },
    ],
    component: () => import("@/pages/articles/p2p/libp2p-gossipsub"),
  },

  /* ── BitTorrent ── */
  {
    slug: "bittorrent",
    title: "비트토렌트가 블록을 모아 조각별로 검증하는 이유",
    subcategory: "p2p-bittorrent",
    sections: [
      { id: "overview", title: "블록 16개를 다 받으면 첫 조각이 완성될까?" },
      { id: "peer-discovery", title: "주소를 찾은 뒤에는 무엇을 대조할까?" },
      { id: "piece-verify", title: "700 KiB를 요청하는 횟수와 검증하는 횟수는 왜 다를까?" },
      { id: "release", title: "전송이 늦을 때와 해시가 다를 때는 각각 어디부터 다시 받을까?" },
    ],
    component: () => import("@/pages/articles/filecoin/bittorrent"),
  },
  {
    slug: "rqbit",
    title: "rqbit가 블록을 받아 검증한 구간을 내보내는 과정",
    subcategory: "p2p-bittorrent",
    sections: [
      { id: "overview", title: "디스크에 쓴 조각은 언제 읽을 수 있을까?" },
      { id: "peer-piece", title: "A에게 맡긴 조각을 B에게 언제 넘길까?" },
      { id: "piece-verify", title: "마지막 블록을 쓴 뒤 조각 전체를 확인한다" },
      { id: "range-release", title: "400 KiB부터 200 KiB를 읽을 때 왜 두 조각이 필요할까?" },
    ],
    component: () => import("@/pages/articles/p2p/rqbit"),
  },

  /* ── Iroh ── */
  {
    slug: "iroh",
    title: "Iroh로 밥에게 연결해 보고서를 받는 과정",
    subcategory: "p2p-iroh",
    sections: [
      { id: "overview", title: "밥과 연결했다면 보고서도 맞게 받았을까?" },
      { id: "endpoint-alpn", title: "밥의 ID와 주소, ALPN은 각각 어디에 쓸까?" },
      { id: "path-selection", title: "왜 12 ms 걸리는 중계에서 20 ms 걸리는 직접 연결로 바꿀까?" },
      { id: "release", title: "보고서를 받지 못했다면 어느 단계에서 멈췄을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/iroh"),
  },
];
