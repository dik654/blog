import type { CategoryBook } from "./types";

export const BLOCKCHAIN_BOOK: CategoryBook = {
  category: "blockchain",
  title: "블록체인",
  description: "송금 한 건이 여러 컴퓨터에 도착한 뒤 장부와 지갑에 남기까지 따라간다. 같은 방식으로 파일의 보관 기록과 거래 뒤에 남은 권리도 읽어 본다.",
  goals: [
    {
      goal: "거래 순서를 정하는 원리부터 알고 싶다",
      volume: "agree",
    },
    {
      goal: "지갑에 보이는 거래와 잔액을 이해하고 싶다",
      volume: "ethereum",
    },
    {
      goal: "실행 노드의 코드를 거래 순서대로 읽고 싶다",
      volume: "reth",
    },
    {
      goal: "검증자의 투표가 남기는 기록을 보고 싶다",
      volume: "prysm",
    },
    {
      goal: "합의 엔진과 앱 사이의 역할을 구분하고 싶다",
      volume: "cosmos",
    },
    {
      goal: "파일 보관과 복구를 따로 확인하고 싶다",
      volume: "filecoin",
    },
    {
      goal: "교환한 수량과 나중에 받을 권리를 대조하고 싶다",
      volume: "onchain",
    }
  ],
  volumes: [
    {
      id: "agree",
      title: "같은 장부를 만드는 조건",
      question: "컴퓨터마다 거래를 받은 순서가 다르면 어느 쪽을 따를까?",
      howToRead: [
        "두 사람이 같은 잔액을 동시에 쓰려고 했다고 가정한다. 어느 쪽을 먼저 처리할지 정해야 하는 이유를 생각한다.",
        "한 컴퓨터가 늦게 답하거나 아예 답하지 않는 경우를 두고 합의 방식마다 남겨 두는 기록을 비교한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/distributed-systems",
          label: "모두 같은 순서로 받았을까?",
        }
      ],
      parts: [
        {
          id: "copies",
          title: "여러 복사본이 본 거래",
          summary: "두 거래의 순서가 뒤바뀌면 같은 명령을 처리한 장부의 결과도 달라질 수 있다.",
          chapters: [
            {
              id: "repeat-order",
              title: "컴퓨터 세 대의 처리 순서",
              summary: "거래를 구별하고 순서를 정한 뒤 같은 규칙으로 처리하는 과정을 본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["distributed-systems", "crypto-theory", "consensus-mechanisms", "smr-theory"],
              }
            },
            {
              id: "pick-history",
              title: "두 기록 중 하나를 고르는 기준",
              summary: "분기의 무게를 따지는 방식과 주변의 응답을 표본으로 삼는 방식을 구분하고 장애를 어디까지 가정했는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["longest-chain", "avalanche-consensus", "bft-theory"],
              }
            },
          ]
        },
        {
          id: "decide",
          title: "결정에 필요한 메시지",
          summary: "한 참여자가 응답하지 않을 때 다른 참여자들이 모은 표와 남긴 기록을 비교한다.",
          chapters: [
            {
              id: "change-leader",
              title: "제안자가 바뀌는 순간",
              summary: "같은 장애를 놓고 다음 제안자가 인수하는 표와 이미 결정한 내용을 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["pbft-deep", "tendermint-bft", "hotstuff-deep", "hotstuff2", "jolteon-ditto"],
              }
            },
            {
              id: "parallel-order",
              title: "여러 갈래로 도착한 거래",
              summary: "거래 묶음들이 서로 가리키는 기록을 그린 뒤 누가 어떤 순서로 처리할지 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["dag-consensus", "narwhal-deep", "bullshark-deep", "tusk", "mysticeti"],
              }
            },
            {
              id: "stalled-order",
              title: "응답이 늦어지는 동안 쌓인 거래",
              summary: "한 번의 지연을 기준으로 자료를 보내는 일과 다음 순서를 결정하는 일을 언제 다시 시작하는지 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["autobahn-deep", "gossipbft", "bft-comparison", "consensus-comparison"],
              }
            },
          ]
        },
        {
          id: "shared-node",
          title: "Commonware가 남긴 기록",
          summary: "블록 한 건을 골라 원문이 오간 경로와 최종 결정을 저장한 위치를 찾아간다.",
          chapters: [
            {
              id: "carry-block",
              title: "블록 원문을 전하는 경로",
              summary: "연결한 상대를 확인한 뒤 블록 원문과 그 식별값이 어디에서 다시 만나는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["commonware-deep-dive", "commonware-crypto-p2p", "commonware-broadcast"],
              }
            },
            {
              id: "keep-vote",
              title: "표를 모은 뒤 남기는 기록",
              summary: "Simplex에서 최종 결정을 내리는 시점과 저장소에서 그 결과를 다시 확인하는 시점을 구별한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["commonware-simplex", "commonware-storage"],
              }
            },
          ]
        },
      ]
    },
    {
      id: "ethereum",
      title: "이더리움에서 한 요청을 읽는 법",
      question: "지갑에 표시된 잔액 한 줄을 어디까지 직접 확인할 수 있을까?",
      howToRead: [
        "한 계정에서 보낸 요청을 고른다. 어느 블록 상태를 기준으로 계산했는지 확인한다.",
        "스스로 확인한 값과 다른 서버에서 받아들인 값을 구분한다. 새 기능은 제안과 실제 적용을 구분해 읽는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/node-architecture",
          label: "어떤 블록을 실행하고 어느 기록을 따를까?",
        }
      ],
      parts: [
        {
          id: "execution",
          title: "노드가 요청을 처리하는 과정",
          summary: "처음 접속한 노드에서 같은 계정을 읽고 어떤 규칙으로 잔액이 바뀌는지 살핀다.",
          chapters: [
            {
              id: "evm-result",
              title: "명령 실행과 계정 상태",
              summary: "이웃 노드와 적용할 규칙을 맞추고 가상 머신이 실행한 결과를 계정 상태와 연결한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["node-architecture", "fork-id", "evm-fundamentals", "evm-advanced", "merkle-patricia-trie"],
              }
            },
            {
              id: "account-change",
              title: "계정과 블록 규칙의 변경",
              summary: "계정이 거래를 승인하는 방법부터 블록을 조립하는 방식까지 변경 대상으로 삼은 부분과 적용 단계를 구분한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["aa-fundamentals", "pq-account", "glamsterdam-block-execution", "ethereum-future-roadmap"],
              }
            },
          ]
        },
        {
          id: "remote-view",
          title: "다른 곳에서 처리한 결과 확인",
          summary: "처리 결과가 다른 체인이나 서버에서 왔다면 원본 자료와 대조할 수 있는 지점을 찾아낸다.",
          chapters: [
            {
              id: "rollup-entry",
              title: "롤업의 자료와 정산",
              summary: "롤업이 남긴 자료의 복원 여부와 비용을 살핀 뒤 거래 확정과 인출 완료를 구분한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["rollup-fundamentals", "da-theory", "da-validation", "robinhood-chain-blob-demand", "robinhood-chain-settlement"],
              }
            },
            {
              id: "light-start",
              title: "Helios가 처음 읽는 블록",
              summary: "시작할 기록을 하나 정하고 새로 도착한 갱신 자료를 확인한 뒤 저장한 값이 달라지는 시점을 찾는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["helios", "helios-bootstrap", "helios-types", "helios-consensus", "helios-update"],
              }
            },
            {
              id: "light-answer",
              title: "원격 조회와 호출 결과",
              summary: "계정 조회와 코드 호출을 나란히 놓고 각 요청이 참조한 상태와 설정을 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["helios-state", "helios-execution", "helios-config"],
              }
            },
            {
              id: "front-source",
              title: "지갑 화면과 제공자의 역할",
              summary: "지갑이 선택한 제공자와 사용자가 실제로 불러온 화면 코드의 출처를 따로 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["kohaku-provider", "kohaku-provider-validation", "webcat-frontend-integrity"],
              }
            },
          ]
        },
        {
          id: "verify-message",
          title: "정보를 밝히는 범위와 확인할 기록",
          summary: "직접 볼 수 있는 값과 증명으로 확인하는 내용을 구별하고 서로 다른 프로그램이 같은 자료를 읽는지 본다.",
          chapters: [
            {
              id: "named-values",
              title: "구현 글에서 쓰는 값의 종류",
              summary: "Rust 예제에서 숫자와 점, 자료를 가리키는 값이 어디에 쓰이는지 구별한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["impl-field-arithmetic", "impl-elliptic-curve", "impl-hash-commitment"],
              }
            },
            {
              id: "proof-record",
              title: "증명과 서비스의 상태",
              summary: "증명 시스템의 설명에서 프로그램이 확인한 범위를 읽고 이를 지갑과 계약에 남은 결과와 대조한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["impl-groth16", "impl-plonk", "railgun", "railgun-validation"],
              }
            },
          ]
        },
      ]
    },
    {
      id: "reth",
      title: "Reth에서 거래 한 건 추적하기",
      question: "거래를 보낸 뒤 실행 노드에서 어떤 기록이 바뀔까?",
      howToRead: [
        "블록 하나를 정하고 같은 블록 번호와 식별값을 여러 저장소에서 찾아본다.",
        "거래가 대기 중일 때와 블록에 포함된 뒤를 나눠 본다. 노드를 다시 시작해도 같은 결과를 찾을 수 있는지 확인한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/reth",
          label: "한 요청이 들어오면 어떤 부분이 움직일까?",
        }
      ],
      parts: [
        {
          id: "reth-start",
          title: "노드 시작과 저장소 선택",
          summary: "설정을 읽은 노드가 어떤 장부를 열고 기록을 어떤 단위로 읽고 쓰는지 정한다.",
          chapters: [
            {
              id: "reth-boot",
              title: "처음 실행할 때 정하는 것",
              summary: "실행 명령에서 체인의 첫 상태를 찾고 한 값이 저장과 전송에 쓰이는 바이트로 바뀌는 과정을 따라간다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth", "reth-cli", "reth-chainspec", "reth-alloy-primitives"],
              }
            },
            {
              id: "reth-pages",
              title: "기록을 모아 쓰거나 나누어 찾기",
              summary: "같은 읽기와 쓰기 작업을 두 구조에 적용하고 복구한 뒤에 읽은 파일과 페이지 수를 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["lsm-tree", "lsm-engine-validation", "bplus-tree", "bplus-index-validation"],
              }
            },
            {
              id: "reth-durable",
              title: "여러 저장소가 보여 주는 한 시점",
              summary: "한 데이터베이스에서 반영을 마친 시점과 여러 저장소에 걸쳐 같은 상태를 읽을 수 있는 시점을 나눠 본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["mdbx-internals", "mdbx-validation", "reth-db", "reth-db-validation"],
              }
            },
          ]
        },
        {
          id: "reth-run",
          title: "하나의 블록에서 재현한 결과",
          summary: "블록을 고정하고 실행 전후에 확인한 값을 비교한다. 중단한 뒤 어디에서 다시 시작할지도 찾는다.",
          chapters: [
            {
              id: "reth-state",
              title: "같은 시점의 자료를 읽는 법",
              summary: "한 블록에서 조회한 계정의 값과 상태 전체를 나타내는 루트가 같은 시점을 가리키는지 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-provider", "reth-provider-validation", "reth-trie"],
              }
            },
            {
              id: "reth-stages",
              title: "단계별 실행과 복구",
              summary: "마지막으로 끝낸 단계와 거래를 실행한 순서를 기록하고 중단 뒤 같은 결과가 나오는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-pipeline", "reth-pipeline-validation", "reth-block-execution", "reth-block-execution-validation"],
              }
            },
            {
              id: "reth-price",
              title: "내장 연산과 가스 비용",
              summary: "내장 연산이 요구하는 가스량과 블록마다 달라지는 단위 가격을 나눠서 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-precompiles", "reth-precompiles-validation", "reth-eip1559", "reth-eip1559-validation"],
              }
            },
          ]
        },
        {
          id: "reth-traffic",
          title: "거래가 도착하고 블록이 바뀔 때",
          summary: "대기하던 거래가 블록에 들어가는 시점과 그 뒤에 장부를 읽는 서비스가 받는 정보를 살핀다.",
          chapters: [
            {
              id: "reth-arrivals",
              title: "이웃이 보낸 거래와 대기열",
              summary: "이웃 노드와 주고받은 메시지에서 대기열에 들어간 거래를 찾고 기록이 바뀌면 어떤 거래를 다시 살필지 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-net", "reth-net-validation", "reth-txpool", "reth-txpool-validation"],
              }
            },
            {
              id: "reth-blob",
              title: "거래 본문과 따로 전한 자료",
              summary: "거래와 별도로 전달된 자료가 저장되고 비용이 정해지는 과정을 본 뒤 블록이 교체될 때 어느 자료가 더 필요한지 확인한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-eip4844", "reth-blob-admission", "reth-blob-storage", "eip4844-blob-fee", "reth-blob-reorg-release"],
              }
            },
            {
              id: "reth-candidate",
              title: "블록 후보를 조립하는 곳",
              summary: "직접 만든 후보와 외부에서 받은 후보를 나란히 놓고 제때 도착하지 않으면 어떤 선택이 남는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-payload-builder", "reth-payload-builder-validation", "reth-mev"],
              }
            },
            {
              id: "reth-output",
              title: "동기화와 바깥의 조회",
              summary: "새 블록까지 따라잡는 과정에서 조회 요청의 답과 변경 알림을 받은 프로그램의 기록을 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["reth-sync", "reth-rpc", "reth-exex"],
              }
            },
          ]
        },
      ]
    },
    {
      id: "prysm",
      title: "Prysm에서 블록이 확정되기까지",
      question: "새 블록이 보이기 시작한 때와 확정되는 때가 왜 다를까?",
      howToRead: [
        "슬롯 하나를 골라 블록을 제안하는 사람과 그 블록을 본 사람이 각각 무엇을 보내는지 확인한다.",
        "분기 두 개를 그려서 지금 따르는 끝과 이미 확정한 지점을 따로 표시한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/prysm",
          label: "Prysm 안에서는 누가 무슨 일을 맡을까?",
        }
      ],
      parts: [
        {
          id: "beacon",
          title: "검증자가 보는 시간과 상태",
          summary: "검증자가 받은 자료가 어느 시각의 상태를 가리키는지 확인한다. 블록이 비어 있던 시간도 표시한다.",
          chapters: [
            {
              id: "prysm-shape",
              title: "자료를 읽는 기준",
              summary: "블록에 들어가는 자료의 표현을 읽고 서명을 확인하는 곳과 상태를 보관하는 곳을 구별한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["prysm", "prysm-ssz", "prysm-bls", "prysm-beacon-state"],
              }
            },
            {
              id: "prysm-clock",
              title: "슬롯 하나를 넘기는 과정",
              summary: "한 슬롯을 지날 때와 여러 슬롯의 묶음인 에폭이 끝날 때의 처리에 블록을 받았을 때의 변화를 더해 본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["prysm-slot-processing", "prysm-epoch-processing", "prysm-block-processing"],
              }
            },
          ]
        },
        {
          id: "validator",
          title: "블록을 제시하고 표를 모으는 사람들",
          summary: "한 검증자가 맡은 일을 추적한다. 같은 시점의 표를 보고 선택한 블록과 확정한 기록을 나눠 찾는다.",
          chapters: [
            {
              id: "prysm-request",
              title: "검증자가 맡은 한 번의 업무",
              summary: "제안과 투표, 동기화 위원회 참여를 같은 시계 위에 놓고 각 메시지를 받을 사람이 무엇을 확인하는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["prysm-validator-client", "prysm-block-proposal", "prysm-attestation", "prysm-sync-committee"],
              }
            },
            {
              id: "prysm-choice",
              title: "현재의 끝과 확정한 지점",
              summary: "두 갈래 중에서 지금 따라갈 쪽을 고르는 일과 앞서 결정한 지점을 되짚어 본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["prysm-forkchoice", "prysm-finality"],
              }
            },
          ]
        },
        {
          id: "beacon-data",
          title: "네트워크에서 조회 화면까지",
          summary: "새로 합류한 노드가 블록을 따라잡고 다른 프로그램에 상태를 알려 주기까지 필요한 자료를 찾는다.",
          chapters: [
            {
              id: "prysm-catch",
              title: "이웃과 연결하고 따라잡기",
              summary: "연결할 이웃을 고르고 새 소식을 받는 과정과 비어 있는 과거 기록을 채우는 과정을 구분한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["prysm-p2p-libp2p", "prysm-gossipsub", "prysm-sync"],
              }
            },
            {
              id: "prysm-query",
              title: "저장한 값과 다시 계산한 값",
              summary: "저장소와 임시 기록에서 필요한 상태를 찾는다. 일반 조회 요청과 실행 노드에 전하는 요청을 구분한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["prysm-beacon-db", "prysm-state-cache", "prysm-beacon-api", "prysm-engine-api"],
              }
            },
          ]
        },
      ]
    },
    {
      id: "cosmos",
      title: "Cosmos에서 합의와 앱이 만나는 곳",
      question: "블록을 고르는 쪽과 거래를 계산하는 쪽은 무엇을 주고받을까?",
      howToRead: [
        "거래 한 건이 제안에 들어가기 전과 블록이 확정된 뒤를 나눠 보자. 어느 프로그램이 무엇을 저장했는지 표시한다.",
        "서로 다른 체인에서 한 요청에 붙은 이름을 따라가면서 어느 지점에서 다른 프로그램으로 처리가 넘어가는지 확인한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/cosmos-sdk",
          label: "한 거래가 앱의 어느 값을 바꿀까?",
        }
      ],
      parts: [
        {
          id: "comet",
          title: "CometBFT가 블록을 넘기는 과정",
          summary: "거래를 받은 합의 엔진과 실제 거래를 처리할 앱 사이의 메시지를 따라간다.",
          chapters: [
            {
              id: "comet-parts",
              title: "블록과 표를 읽는 두 프로그램",
              summary: "Cosmos SDK와 CometBFT의 역할을 구분하고 블록과 표가 오갈 때 확인하는 내용을 짚는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["cosmos-sdk", "cometbft", "cometbft-types", "cometbft-crypto"],
              }
            },
            {
              id: "comet-round",
              title: "도착한 거래가 제안에 오르는 때",
              summary: "거래가 전달되는 경로에서 대기열에 들어온 시점과 합의를 위한 제안에 실린 시점을 찾는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["cometbft-p2p", "cometbft-mempool", "cometbft-consensus"],
              }
            },
            {
              id: "comet-save",
              title: "앱 호출과 저장한 결과",
              summary: "앱과 합의 엔진이 주고받은 호출 기록에서 실행을 마친 시점과 값을 저장한 시점을 찾는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["cometbft-abci", "cometbft-execution", "cometbft-state"],
              }
            },
          ]
        },
        {
          id: "evm-app",
          title: "이더리움 방식의 거래를 처리하는 체인",
          summary: "한 체인 안에서 실행과 합의가 만나는 경로를 찾고 여러 구현이 서로 다른 이름으로 기록하는 값을 비교한다.",
          chapters: [
            {
              id: "cosmos-evm",
              title: "거래의 두 가지 이름",
              summary: "두 체인의 사례에서 이더리움 형식의 거래와 블록에 기록된 거래를 연결하는 값을 찾아본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["initia-evm", "evmos"],
              }
            },
            {
              id: "cosmos-bridge",
              title: "블록을 넘긴 뒤 일어나는 일",
              summary: "실행 엔진으로 블록 자료를 넘기는 사례와 확정된 기록을 보상에 반영하는 사례를 나눠 본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["omni-octane", "berachain"],
              }
            },
          ]
        },
      ]
    },
    {
      id: "filecoin",
      title: "파일 한 개를 맡기고 되찾는 과정",
      question: "파일을 맡겼다는 약속과 지금 읽을 수 있다는 사실은 어떻게 다를까?",
      howToRead: [
        "파일의 이름과 보관 계약, 저장 위치를 구분한다. 약속한 기간에 남긴 기록을 찾는다.",
        "저장 상태를 확인하는 절차와 파일을 직접 내려받는 경로를 나란히 본다. 두 경우에 필요한 자료가 어떻게 다른지 살핀다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/filecoin-lotus",
          label: "내 파일을 누가 받아서 보관할까?",
        }
      ],
      parts: [
        {
          id: "lotus",
          title: "파일을 맡길 때 남는 기록",
          summary: "파일을 보내고 보관을 맡긴 사람이 읽을 수 있는 기록과 네트워크가 결정한 블록을 대조한다.",
          chapters: [
            {
              id: "lotus-deal",
              title: "파일 전송과 보관 계약",
              summary: "한 파일의 식별값과 보관을 약속한 계약, 실제 보관 단위인 섹터가 가리키는 대상을 구분한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["filecoin-lotus", "ipfs-filecoin-storage", "lotus-market", "lotus-miner"],
              }
            },
            {
              id: "lotus-message",
              title: "메시지와 상태를 저장하는 노드",
              summary: "대기 중인 메시지가 블록에 들어가고 노드가 블록을 따라잡은 뒤 바뀐 기록을 읽는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["lotus-mpool", "lotus-chain", "lotus-state"],
              }
            },
            {
              id: "lotus-agree",
              title: "블록 선택과 빠른 확정",
              summary: "노드가 따라가는 체인을 정하는 과정과 그 위에서 확정 지점을 공유하는 과정을 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["expected-consensus", "filecoin-f3"],
              }
            },
          ]
        },
        {
          id: "proof-time",
          title: "저장한 사실을 확인하는 시간",
          summary: "저장을 시작할 때 확인한 내용과 그 뒤 일정한 시점에 다시 확인한 내용을 나눠 적는다.",
          chapters: [
            {
              id: "store-proof",
              title: "복제본과 기간에 관한 기록",
              summary: "파일의 복제본을 만들었다는 증명과 보관이 이어지고 있다는 증명의 쓰임을 구분하고 확인 작업을 맡은 곳을 찾는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["pos-theory", "filecoin-proofs", "proofs-porep", "proofs-post", "proofs-snark"],
              }
            },
            {
              id: "time-source",
              title: "시간과 공통의 추첨 결과",
              summary: "일정한 계산을 거쳐 나온 결과와 여러 참여자가 함께 발표한 값을 구분하고 각각 언제 공개되는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["vdf", "drand"],
              }
            },
          ]
        },
        {
          id: "file-services",
          title: "자료를 다시 읽는 서비스",
          summary: "맡긴 자료를 필요한 순간에 읽어야 하는 서비스에서 보관 여부와 응답 가능성을 따로 살핀다.",
          chapters: [
            {
              id: "hot-read",
              title: "읽기 요청과 복원 가능성",
              summary: "자료를 복원할 조건을 살피고 보관 여부 확인과 빠른 읽기를 지원하는 서비스에서 남기는 기록을 본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["erasure-coding", "filecoin-pdp", "filecoin-storacha", "filecoin-onchain-cloud"],
              }
            },
            {
              id: "file-app",
              title: "저장망의 앱과 별도 네트워크",
              summary: "파일과 관련된 규칙을 실행하는 곳과 하위 네트워크의 기록을 구별한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["filecoin-fvm", "filecoin-ipc"],
              }
            },
          ]
        },
      ]
    },
    {
      id: "onchain",
      title: "교환과 대출, 상환의 장부",
      question: "거래가 끝난 뒤 누가 무엇을 돌려받을 수 있을까?",
      howToRead: [
        "수량이 달라지는 순간을 표시한다. 주문을 냈을 때와 체결 뒤 실제로 잔액이 변한 때를 구별한다.",
        "영수증에 적힌 수량과 청구할 수 있는 자산을 나란히 놓는다. 서로 다른 계약을 같은 조건으로 보지 않도록 한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "blockchain/dydx",
          label: "보낸 주문이 어디에 남았을까?",
        }
      ],
      parts: [
        {
          id: "exchange",
          title: "교환이 끝나는 순간",
          summary: "주문을 맞추는 시장과 자산을 모아 둔 풀에서 각각 무엇을 기준으로 교환 수량을 정하는지 살핀다.",
          chapters: [
            {
              id: "match-order",
              title: "주문과 거래의 확정",
              summary: "주문을 받아 정산하는 두 시장을 비교한 뒤 별도의 체인 사례에서 기록이 확정되는 단계를 찾아본다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["dydx", "hyperliquid", "giwa-chain"],
              }
            },
            {
              id: "swap-pool",
              title: "풀에서 나가는 수량",
              summary: "한 번의 교환에서 풀의 두 잔액이 어떻게 변하고 어느 시점에 남은 금액을 정산하는지 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["uniswap-v2", "uniswap-v3", "uniswap-v4", "curve-stable"],
              }
            },
          ]
        },
        {
          id: "token-claim",
          title: "빌린 금액과 돌려받을 자산",
          summary: "매매로 수량이 변한 계정에서 빌린 금액과 담보, 상환을 청구할 상대를 따로 표시한다.",
          chapters: [
            {
              id: "lending",
              title: "대출과 담보의 장부",
              summary: "이자가 붙은 대출 잔액을 먼저 찾고 담보 가치가 달라질 때 두 서비스가 확인하는 조건을 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["aave-v3", "compound-v3"],
              }
            },
            {
              id: "redemption",
              title: "토큰을 현금으로 돌려받는 과정",
              summary: "발행과 담보, 매매와 상환을 나누고 토큰별로 보유자가 행사할 수 있는 권리를 대조한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: ["stablecoin-overview", "usdc-circle", "dai-maker", "rwa-composition"],
              }
            },
          ]
        },
      ]
    },
  ]
};
