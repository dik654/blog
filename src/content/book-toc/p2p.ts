import type { CategoryBook } from "./types";

/** 피어 발견, 연결, 범용 프로토콜, 파일 전송의 네 단계를 두 권에 담는다. */
export const P2P_BOOK: CategoryBook = {
  category: "p2p",
  title: "P2P 목차",
  description:
    "파일 한 조각을 받으려면 누구에게 무엇을 요청할까? 연락처 후보를 모아 상대에게 연결한 뒤, 받은 내용이 요청과 일치하는지 확인할 때까지 따라간다.",
  goals: [
    { goal: "이웃과 연락처를 찾고 연결을 맺는 과정부터 보고 싶다", volume: "pp-start" },
    { goal: "라이브러리가 상대를 확인하고 조각을 건네는 과정을 따라가고 싶다", volume: "pp-get" },
  ],
  volumes: [
    {
      id: "pp-start",
      title: "발견과 연결",
      question: "찾는 파일 조각을 누구에게 어떤 길로 요청할까?",
      howToRead: [
        "1부에서는 거리 40·52·77에서 출발한 연락처 표가 어떻게 바뀌는지 본다. 주소를 받아도 아직 연결이 되지 않은 이유를 짚는다.",
        "2부에서는 응답이 오가는 경로를 확인하고 연결을 맺는다. 이웃의 소식을 받은 뒤에는 요청할 조각을 어떤 이름으로 가리킬지 살핀다.",
      ],
      guides: [
        {
          kind: "article",
          route: "p2p/kademlia",
          label: "가까운 피어를 찾는 거리의 뜻",
        },
      ],
      parts: [
        {
          id: "pp-find",
          title: "피어 후보",
          summary: "거리순으로 정리한 연락처와 주소를 확인한 기록을 비교한다. 어느 쪽도 파일을 받았다는 증거가 되지는 않는다.",
          chapters: [
            {
              id: "pp-near",
              title: "거리와 신뢰",
              summary: "누가 파일을 갖고 있는지 모른다면 가까운 피어에게 다음 후보를 묻는다. 가까운 연락처들이 서로 독립적인지도 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "kademlia",
                  "kad-lookup",
                  "dht-security",
                ],
              },
            },
            {
              id: "pp-record",
              title: "주소 확인",
              summary: "같은 연락처 16개를 발견 프로토콜 두 가지에서 어떻게 나눠 받는지 살핀다. 이 목록으로 얻은 것은 연결을 시도할 후보다.",
              source: {
                kind: "list",
                main: [
                  "discv4",
                  "discv5",
                ],
              },
            },
          ],
        },
        {
          id: "pp-connect",
          title: "경로와 소식",
          summary: "연결에 쓸 경로를 고르고 전송을 시작한다. 소식을 받으면 이제 어떤 내용을 요청할지 확인한다.",
          chapters: [
            {
              id: "pp-link",
              title: "연결과 전송",
              summary: "어느 경로로 상대에게 닿는지 확인하고, 연결을 보호한 뒤 여러 스트림에서 자료를 받는 과정을 본다.",
              source: {
                kind: "list",
                main: [
                  "nat-traversal",
                  "tls-fundamentals",
                  "quic-fundamentals",
                ],
              },
            },
            {
              id: "pp-name",
              title: "소식과 내용",
              summary: "이웃이 나눠 보낸 소식에 붙은 번호와 실제 파일 조각의 내용을 가리키는 이름을 구분한다.",
              source: {
                kind: "list",
                main: [
                  "gossip-fundamentals",
                  "content-addressing",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "pp-get",
      title: "요청과 수신",
      question: "받은 조각을 언제 파일의 일부로 읽어도 될까?",
      howToRead: [
        "1부에서는 밥의 주소와 실제로 연결된 상대를 대조한다. TCP와 QUIC에서 여러 스트림을 쓰는 방법도 비교한다.",
        "2부에서는 공지에 적힌 블록을 가져온다. BitTorrent와 Iroh 사례를 보며 연결에 성공한 시점과 파일을 읽을 수 있는 시점을 구분한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "p2p/libp2p",
          label: "밥에게 보낸 요청의 응답은 어디로 올까?",
        },
      ],
      parts: [
        {
          id: "pp-stack",
          title: "연결과 스트림",
          summary: "밥에게 연결을 요청한 앨리스가 실제 상대를 확인한 뒤, 한 연결에 여러 요청을 나눠 싣는다.",
          chapters: [
            {
              id: "pp-peer",
              title: "상대 확인",
              summary: "앨리스가 밥의 주소를 보고 연결할 때 라이브러리가 확인한 상대와 애초에 기대한 상대를 대조한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "libp2p",
                  "libp2p-noise",
                  "libp2p-tcp",
                ],
              },
            },
            {
              id: "pp-streams",
              title: "여러 스트림",
              summary: "한 연결에서 큰 조각과 짧은 확인 메시지가 오가는 모습을 TCP와 QUIC 경로에서 각각 살핀다.",
              source: {
                kind: "list",
                main: [
                  "libp2p-yamux",
                  "libp2p-quic",
                ],
              },
            },
          ],
        },
        {
          id: "pp-data",
          title: "파일 조각",
          summary: "공지에서 필요한 블록의 이름을 찾고, 요청한 내용이 맞는지 확인한 뒤 파일을 읽는다.",
          chapters: [
            {
              id: "pp-fetch",
              title: "공지와 요청",
              summary: "앨리스가 보고서의 새 버전을 알리자 밥은 공지를 확인하고 필요한 블록을 따로 요청한다.",
              source: {
                kind: "list",
                main: [
                  "libp2p-gossipsub",
                  "kubo",
                ],
              },
            },
            {
              id: "pp-accept",
              title: "수신과 검증",
              summary: "블록을 모아 조각을 확인하는 BitTorrent와 요청 권한과 수신 내용을 별도로 확인하는 Iroh 사례를 비교한다.",
              source: {
                kind: "list",
                main: [
                  "bittorrent",
                  "rqbit",
                  "iroh",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
