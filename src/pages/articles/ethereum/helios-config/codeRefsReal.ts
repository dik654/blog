import type { CodeRef } from "@/components/code/types";
import configModRs from "./codebase/helios-0120/config-mod.rs?raw";
import networksMainnetRs from "./codebase/helios-0120/networks-mainnet.rs?raw";
import builderStartupRs from "./codebase/helios-0120/builder-startup.rs?raw";
import databaseRs from "./codebase/helios-0120/database.rs?raw";
import consensusStartupRs from "./codebase/helios-0120/consensus-startup.rs?raw";
import checkpointAgeRs from "./codebase/helios-0120/checkpoint-age.rs?raw";
import checkpointPluralityRs from "./codebase/helios-0120/checkpoint-plurality.rs?raw";
import clientNewRs from "./codebase/helios-0120/client-new.rs?raw";
import nodeReadinessRs from "./codebase/helios-0120/node-readiness.rs?raw";

const PINNED = "a16z/helios v0.12.0 · commit 2af9b418";

export const codeRefsReal: Record<string, CodeRef> = {
  "helios-config-merge": {
    path: "helios@v0.12.0/ethereum/src/config/mod.rs",
    code: configModRs,
    lang: "rust",
    highlight: [48, 63],
    desc: `기본 설정과 TOML, CLI 값이 다르면 무엇이 남을까?\n\n${PINNED}에서 Config::from_file이 기본값과 TOML, CLI 순서로 Figment에 설정을 합친다. 뒤의 값이 같은 키를 덮어쓴다. 출처를 별도 기록으로 남기지는 않는다.`,
    annotations: [
      { lines: [49, 56], color: "sky", note: "세 입력을 서로 다른 설정 제공자로 준비한다." },
      { lines: [58, 63], color: "emerald", note: "기본값과 TOML, CLI 순서로 합친다." },
    ],
  },
  "helios-network": {
    path: "helios@v0.12.0/ethereum/src/config/networks.rs",
    code: networksMainnetRs,
    lang: "rust",
    highlight: [20, 129],
    desc: `네트워크 이름 하나가 어떤 조건을 함께 정할까?\n\n${PINNED}에서 Mainnet, Sepolia, Hoodi, Plataberget을 제공한다. 메인넷의 체인 정보와 최초 상태, 포크 일정, 기본 체크포인트와 최대 나이를 함께 둔다. 이 설정이 실제 접속점의 체인까지 확인해 주지는 않는다.`,
    annotations: [
      { lines: [20, 28], color: "sky", note: "0.12.0에서 지원하는 네 네트워크다." },
      { lines: [78, 89], color: "emerald", note: "메인넷의 체크포인트와 RPC, 체인 정보를 확인한다." },
      { lines: [90, 123], color: "violet", note: "합의 포크가 적용되는 에포크와 버전을 한 묶음으로 관리한다." },
      { lines: [124, 128], color: "amber", note: "실행 포크 일정과 체크포인트의 나이 기준 14일도 같은 묶음에서 온다." },
    ],
  },
  "helios-builder": {
    path: "helios@v0.12.0/ethereum/src/builder.rs",
    code: builderStartupRs,
    lang: "rust",
    highlight: [1, 114],
    desc: `최종 설정을 실제 구성 요소에 어떻게 넘길까?\n\n${PINNED}에서 빌더가 항목에 따라 직접 지정한 값과 Config, 네트워크 기본값에서 골라 ConsensusClient를 만든다. 이 함수에는 접속점 상태와 체인, 지원 기능을 모두 점검하는 단계가 없다.`,
    annotations: [
      { lines: [1, 16], color: "sky", note: "네트워크나 사용자 설정에서 기본값을 만들고 합의 접속점을 정한다." },
      { lines: [18, 39], color: "emerald", note: "실행 접속점과 체크포인트를 항목별로 고른다." },
      { lines: [41, 80], color: "amber", note: "데이터 디렉터리와 수신 주소, 대체 출처와 엄격한 나이 검사 옵션을 모은다." },
      { lines: [88, 114], color: "violet", note: "최종 Config를 만들어 ConsensusClient를 시작한다." },
    ],
  },
  "helios-filedb": {
    path: "helios@v0.12.0/ethereum/src/database.rs",
    code: databaseRs,
    lang: "rust",
    highlight: [29, 69],
    desc: `로컬 체크포인트 파일은 어디까지 보장할까?\n\n${PINNED}에서 FileDB가 파일을 비운 뒤 32바이트를 바로 쓰고 읽을 때 길이가 정확히 32바이트인지 확인한다. 임시 파일과 fsync, 원자적 이름 변경, 디렉터리 동기화는 보이지 않는다.`,
    annotations: [
      { lines: [42, 53], color: "rose", note: "기존 파일을 비우고 바로 쓰므로 중단 시 이전 값의 보존을 보장하지 않는다." },
      { lines: [56, 68], color: "emerald", note: "읽기에 성공하고 길이가 32바이트여야 한다. 아니면 네트워크 기본값을 쓴다." },
    ],
  },
  "helios-checkpoint-select": {
    path: "helios@v0.12.0/ethereum/src/consensus.rs",
    code: consensusStartupRs,
    lang: "rust",
    highlight: [1, 62],
    desc: `시작 시 어떤 체크포인트를 쓰며 동기화 실패 뒤에는 어떻게 될까?\n\n${PINNED}에서 직접 지정한 값과 DB, 네트워크 기본값 순으로 고른다. 첫 동기화가 실패하면 설정한 대체 출처를 시도한다. 초기 블록을 보낸 뒤 합의 상태가 Synced로 바뀐다.`,
    annotations: [
      { lines: [13, 15], color: "emerald", note: "직접 지정한 값, DB, 기본 체크포인트 순으로 고른다." },
      { lines: [34, 54], color: "rose", note: "첫 동기화에 실패하면 외부 목록이나 설정된 대체 출처를 고른다." },
      { lines: [57, 62], color: "sky", note: "초기 블록을 보낸 뒤 합의 상태가 Synced가 된다." },
    ],
  },
  "helios-checkpoint-age": {
    path: "helios@v0.12.0/ethereum/src/consensus.rs",
    code: checkpointAgeRs,
    lang: "rust",
    highlight: [1, 42],
    desc: `체크포인트가 오래되면 무조건 중단할까?\n\n${PINNED}에서 현재 슬롯과 초기 헤더 슬롯의 시각 차이를 허용 나이와 비교한다. 허용값 이상이면 strict_checkpoint_age가 true일 때 CheckpointTooOld를 돌려준다. false일 때는 경고 뒤 초기 증명 검사를 계속한다.`,
    annotations: [
      { lines: [8, 16], color: "rose", note: "허용 나이 이상이면 strict=true에서 오류를, false에서 경고를 낸다." },
      { lines: [18, 19], color: "emerald", note: "나이를 확인한 뒤에도 초기 머클 증명은 따로 검증한다." },
      { lines: [29, 42], color: "sky", note: "최초 시각에 슬롯 번호×12초를 더해 두 시각을 구한다. 차이를 최대 나이와 비교한다." },
    ],
  },
  "helios-checkpoint-fallback": {
    path: "helios@v0.12.0/ethereum/src/config/checkpoints.rs",
    code: checkpointPluralityRs,
    lang: "rust",
    highlight: [17, 80],
    desc: `외부 대체 출처들이 서로 다른 루트를 보내면 무엇을 고를까?\n\n${PINNED}에서 여러 곳의 응답을 동시에 모으고 가장 큰 에포크만 남긴다. 그중 가장 자주 나온 블록 루트를 고른다. 이 규칙은 응답을 모아 값을 선택할 뿐, 합의를 통해 출처의 신뢰를 증명하지 않는다.`,
    annotations: [
      { lines: [21, 54], color: "sky", note: "여러 외부 서비스에서 유효한 블록 루트 응답만 모은다." },
      { lines: [56, 66], color: "amber", note: "가장 최근 에포크의 응답만 남긴다." },
      { lines: [68, 80], color: "rose", note: "그 에포크에서 가장 많이 나온 루트를 고른다. 신뢰한다는 증거는 없다." },
    ],
  },
  "helios-client-new": {
    path: "helios@v0.12.0/core/src/client/mod.rs",
    code: clientNewRs,
    lang: "rust",
    highlight: [24, 43],
    desc: `동기화가 끝나야 JSON-RPC 소켓을 열까?\n\n${PINNED}에서 HeliosClient::new는 rpc_address가 있으면 jsonrpc::start 작업을 곧바로 시작한다. 소켓이 연결을 받아도 동기화와 서비스 준비 여부는 따로 확인한다.`,
    annotations: [
      { lines: [25, 31], color: "sky", note: "노드를 만든 직후다." },
      { lines: [33, 40], color: "rose", note: "서비스 준비 여부를 따로 기다리지 않고 JSON-RPC 작업을 시작한다." },
    ],
  },
  "helios-wait-synced": {
    path: "helios@v0.12.0/core/src/client/node.rs",
    code: nodeReadinessRs,
    lang: "rust",
    highlight: [14, 29],
    desc: `헬리오스에서 동기화 완료를 기다리는 조건은 무엇일까?\n\n${PINNED}에서 wait_synced가 합의 상태를 확인한 뒤 최초의 최신 블록과 확정 블록이 있다면 그 블록까지 기다린다. 배포 플랫폼은 서비스에 요청을 보낼지 따로 판단한다.`,
    annotations: [
      { lines: [14, 18], color: "sky", note: "먼저 합의 클라이언트의 Synced 상태를 기다린다." },
      { lines: [19, 28], color: "emerald", note: "처음 받은 최신 블록과 확정 블록이 있다면 그 블록까지 캐시에 들어올 때를 기다린다." },
    ],
  },
};
