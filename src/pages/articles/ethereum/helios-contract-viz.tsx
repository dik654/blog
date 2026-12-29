import VizFrame from "@/components/viz/VizFrame";

type Mode =
  | "type-boundary"
  | "light-client-types"
  | "signing-context"
  | "ssz-proof"
  | "config-precedence"
  | "network-bundle"
  | "client-startup"
  | "checkpoint-storage";

const FLOWS: Record<
  Mode,
  {
    eyebrow: string;
    title: string;
    description: string;
    steps: readonly { label: string; detail: string; receipt: string }[];
    note: string;
  }
> = {
  "type-boundary": {
    eyebrow: "CL → verified EL view",
    title: "타입 이름보다 먼저 각 값의 검증 책임을 나눕니다",
    description: "고정 예시 slot 8,192의 light-client update가 어떤 commitment를 거쳐 실행 상태 조회의 기준이 되는지 추적합니다.",
    steps: [
      { label: "Wire bytes", detail: "fork별 SSZ schema로 bounded decode", receipt: "bytes digest · fork" },
      { label: "CL header", detail: "slot · beacon state root · body root", receipt: "header root" },
      { label: "Execution header", detail: "execution branch로 beacon body에 결속", receipt: "block · state root" },
      { label: "State query", detail: "EIP-1186 proof를 같은 state root에 대조", receipt: "view identity" },
    ],
    note: "BeaconBlockHeader.state_root는 BeaconState의 root입니다. EVM account trie root는 검증된 execution payload header에서 따로 읽습니다.",
  },
  "light-client-types": {
    eyebrow: "Typed state transition",
    title: "메시지·서명·누적 store를 서로 다른 생명주기로 읽습니다",
    description: "Update 하나가 검증되더라도 store의 모든 field가 자동으로 전진하는 것은 아닙니다.",
    steps: [
      { label: "Header", detail: "beacon + fork별 execution fields", receipt: "slot · roots" },
      { label: "SyncAggregate", detail: "participant bits + BLS signature", receipt: "participants · signing root" },
      { label: "Update", detail: "attested/finalized/next committee branches", receipt: "validation outcome" },
      { label: "Store", detail: "optimistic/finalized header + current/next committee", receipt: "pre/post store root" },
    ],
    note: "Optimistic head, finalized head, current committee와 next committee는 서로 다른 조건으로 갱신됩니다. 최신 slot 하나로 모두 덮어쓰지 않습니다.",
  },
  "signing-context": {
    eyebrow: "Domain separation",
    title: "같은 object root도 역할·fork·network가 다르면 다른 서명 메시지입니다",
    description: "Domain type과 fork data root를 결합해 signature가 다른 역할이나 chain에서 재사용되지 않게 합니다.",
    steps: [
      { label: "Object root", detail: "SSZ hash_tree_root(message)", receipt: "32-byte root" },
      { label: "Fork data", detail: "fork version + genesis validators root", receipt: "fork-data root" },
      { label: "Domain", detail: "domain type + root prefix", receipt: "32-byte domain" },
      { label: "Signing root", detail: "object root + domain commitment", receipt: "BLS input" },
    ],
    note: "BLS signature가 수학적으로 유효해도 active fork, duty type, network와 participant set을 잘못 골랐다면 update는 유효하지 않습니다.",
  },
  "ssz-proof": {
    eyebrow: "SSZ proof contract",
    title: "Schema가 bytes 배치와 Merkle path를 함께 결정합니다",
    description: "Decode 성공, object root 일치, branch 검증을 한 단계로 뭉치지 않고 순서대로 확인합니다.",
    steps: [
      { label: "Schema", detail: "fixed/variable fields · list limits", receipt: "type + fork" },
      { label: "Canonical bytes", detail: "offset·length·full consumption", receipt: "decode result" },
      { label: "Merkleize", detail: "32-byte chunks · mix-in length", receipt: "object root" },
      { label: "Branch", detail: "generalized index의 sibling path", receipt: "root equality" },
    ],
    note: "Schema나 fork가 달라지면 같은 bytes를 다른 object로 읽을 수 있습니다. Source commit·fork·preset은 proof receipt에 포함해야 합니다.",
  },
  "config-precedence": {
    eyebrow: "Config normalization",
    title: "Base·TOML·CLI가 Config 하나로 병합됩니다",
    description: "0.12.0 구현의 merge 순서와 운영 계층이 따로 남겨야 할 provenance를 구분합니다.",
    steps: [
      { label: "Network default", detail: "chain ID · genesis · forks · endpoint", receipt: "network profile" },
      { label: "TOML", detail: "network section의 operator override", receipt: "file digest" },
      { label: "CLI", detail: "이번 실행의 explicit override", receipt: "argv redacted" },
      { label: "Typed config", detail: "뒤 provider가 앞 후보를 덮어씀", receipt: "최종값" },
    ],
    note: "Figment merge 순서는 0.12.0의 구현 사실입니다. Source와 가려진 후보를 launch receipt에 보존하는 일은 [A] 운영 제안이며, parse 성공은 sync readiness가 아닙니다.",
  },
  "network-bundle": {
    eyebrow: "네트워크 설정",
    title: "네트워크 이름은 합의와 실행에 쓰는 규칙을 함께 정한다",
    description: "다른 네트워크에서 한 항목만 가져와도 서명 확인이나 실행 포크 선택이 어긋날 수 있다.",
    steps: [
      { label: "체인", detail: "체인 ID와 최초 시각, 최초 루트", receipt: "네트워크 정보" },
      { label: "합의 포크", detail: "에포크와 4바이트 포크 버전", receipt: "적용할 합의 포크" },
      { label: "실행 포크", detail: "적용할 시각의 일정", receipt: "적용할 실행 포크" },
      { label: "접속점", detail: "합의와 실행 역할을 구분한다", receipt: "두 제공자의 입력값" },
    ],
    note: "헬리오스 0.12.0은 Mainnet과 Sepolia, Hoodi와 Plataberget을 제공한다. 빌더는 역할에 따라 주소를 넘기지만 체인과 지원 기능을 모두 사전에 확인하지는 않는다.",
  },
  "client-startup": {
    eyebrow: "소켓과 동기화, 준비 상태",
    title: "RPC 소켓이 열려도 검증된 최신 블록을 기다려야 한다",
    description: "0.12.0에서 클라이언트를 만들고 동기화하는 과정과 운영 제안 [A]의 서비스 편입을 구분한다.",
    steps: [
      { label: "설정 병합", detail: "기본값과 TOML, CLI를 합친다", receipt: "최종 설정" },
      { label: "객체 구성", detail: "합의 클라이언트와 실행 제공자를 만든다", receipt: "클라이언트 객체" },
      { label: "수신과 동기화", detail: "JSON-RPC와 동기화가 겹칠 수 있다", receipt: "소켓과 동기화 상태" },
      { label: "기다린 뒤 확인", detail: "첫 블록과 대표 조회까지 확인한다", receipt: "[A] 준비된 배포본" },
    ],
    note: "HeliosClient::new는 rpc_address가 있으면 서버 작업을 곧바로 시작한다. 기본 CLI는 별도 API인 wait_synced를 자동으로 호출하지 않는다. 배포 준비를 판단할 주체를 정해야 한다.",
  },
  "checkpoint-storage": {
    eyebrow: "체크포인트의 선택과 저장",
    title: "32바이트 파일은 캐시다. 출처와 보존 여부를 따로 확인한다",
    description: "현재 구현이 하는 일과 운영 환경에서 보완할 일을 나눠 살핀다.",
    steps: [
      { label: "선택", detail: "직접 지정, 로컬 파일, 기본값 순이다. 동기화 실패 시 대체 출처를 검토한다", receipt: "출처의 권한" },
      { label: "검증", detail: "나이 정책과 초기 증명을 확인한다", receipt: "동기화 결과" },
      { label: "저장", detail: "32바이트 체크포인트를 쓴다", receipt: "경로와 요약 해시, 기록 결과" },
      { label: "재시작", detail: "길이가 맞지 않으면 기본값을 쓴다", receipt: "읽기 결과" },
    ],
    note: "0.12.0의 FileDB는 파일을 비운 뒤 쓴다. 엄격한 검사를 끄면 오래된 체크포인트에 경고만 남긴다. 원자적 저장과 오래된 기준의 거절은 [A] 운영 제안이다.",
  },
};

export default function HeliosContractViz({ mode }: { mode: Mode }) {
  const flow = FLOWS[mode];
  return (
    <VizFrame eyebrow={flow.eyebrow} title={flow.title} description={flow.description} note={flow.note}>
      <ol className="grid min-w-0 gap-4 lg:grid-cols-4">
        {flow.steps.map((step, index) => (
          <li key={step.label} className="min-w-0 border-t border-border pt-4">
            <div className="flex min-w-0 items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
              <p className="min-w-0 break-words text-sm font-bold leading-5 text-foreground">{step.label}</p>
            </div>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">{step.detail}</p>
            <p className="mt-3 break-words border-l border-primary/50 pl-3 text-xs leading-5 text-foreground/75">
              receipt · {step.receipt}
            </p>
          </li>
        ))}
      </ol>
    </VizFrame>
  );
}
