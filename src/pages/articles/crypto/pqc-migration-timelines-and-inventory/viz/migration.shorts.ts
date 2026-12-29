import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: inequality(X+Y>Z) → layers(목록 조사의 층).
 * 첫째 그림의 숫자는 모두 설명용 가정: 비밀을 지킬 기간 X = 10년, 전환 기간 Y = 6년, 기준 기간 Z = 15년.
 *   X + Y = 16 > 15 → 1년 늦음. 전환을 4년으로 줄이면 10 + 4 = 14 < 15.
 * 둘째 그림은 목록 조사의 여섯 층(프로토콜, 인증서, 라이브러리, 하드웨어, 저장 데이터, 외부 공급자)을 한 층씩 더하고 맨 아래 목록 표에 모은다.
 */

const X = (tone?: ShortNode["tone"]): ShortNode => ({ id: "x", label: "비밀 기간 X", role: "10년(가정)", x: C[0], y: R[0], tone });
const Y = (tone?: ShortNode["tone"]): ShortNode => ({ id: "y", label: "전환 기간 Y", role: "6년(가정)", x: C[1], y: R[1], tone });
const Z = (tone?: ShortNode["tone"]): ShortNode => ({ id: "z", label: "기준 기간 Z", role: "(가정) 15년", x: C[0], y: R[2], tone: tone ?? "muted" });
const SUM = (tone?: ShortNode["tone"]): ShortNode => ({ id: "sum", label: "X + Y", role: "10 + 6 = 16년", x: C[1], y: R[2], tone });
const LATE: ShortNode = { id: "late", label: "Z를 15년으로", role: "1년 늦음", x: C[0], y: R[3], tone: "warn" };
const FIX: ShortNode = { id: "fix", label: "Y를 4년으로", role: "14년이라 제때", x: C[1], y: R[3], tone: "store" };

export const MIGRATION_INEQUALITY_SHORT: ShortExplainerSpec = {
  id: "migration-x-plus-y",
  tag: "전환 일정 · X + Y > Z",
  question: "전환 일정에 여유가 있을까?",
  scenes: [
    {
      label: "X",
      title: "고객 기록을 보호할 기간부터 정한다",
      subtitle: "기록의 성격에 따라 달라진다",
      diagram: {
        nodes: [X("accent")],
        marks: [
          { x: 2, y: 112, text: "오늘", tone: "muted", anchor: "start" },
          { x: 286, y: 112, text: "X년 뒤", tone: "muted", anchor: "end" },
        ],
        highlight: ["x"],
      },
      takeaway: "이 예의 **비밀 기간 X**는 10년이다.",
      narration: "고객 기록의 비밀 기간 X를 10년으로 가정한다. 오래 보호해야 할수록 전환을 일찍 시작해야 한다.",
      mentions: ["비밀 기간 X"],
    },
    {
      label: "Y",
      title: "목록 조사부터 적용까지 얼마나 걸릴까",
      subtitle: "조사 2년, 시범 2년, 전환 2년",
      diagram: {
        nodes: [X(), Y("accent")],
        edges: [{ from: "x", to: "y", dir: "none" }],
        highlight: ["y"],
      },
      takeaway: "세 기간을 합한 **전환 기간 Y**는 6년이다.",
      narration: "목록 조사에 2년, 시범 적용에 2년, 실제 전환에 2년이 걸린다면 전환 기간 Y는 6년이다. 이 기간에도 고객 기록이 계속 쌓인다.",
      mentions: ["전환 기간 Y"],
    },
    {
      label: "Z",
      title: "기존 방식에 의존할 수 있는 기간을 가정한다",
      subtitle: "비교를 위한 가정",
      diagram: {
        nodes: [X(), Y(), Z("accent")],
        edges: [{ from: "x", to: "y", dir: "none" }, { from: "y", to: "z", dashed: true }],
        highlight: ["z"],
      },
      takeaway: "**기준 기간 Z**는 15년으로 둔다.",
      narration: "기준 기간 Z의 실제 값은 알 수 없다. 여기서는 계획을 비교하기 위해 15년을 가정한다.",
      mentions: ["기준 기간 Z"],
    },
    {
      label: "합",
      title: "전환 직전의 마지막 기록까지 보호한다",
      subtitle: "10 + 6 = 16년",
      diagram: {
        nodes: [X(), Y(), Z(), SUM("accent")],
        edges: [{ from: "x", to: "y", dir: "none" }, { from: "y", to: "sum", dir: "none" }, { from: "z", to: "sum", dashed: true, dir: "both" }],
        highlight: ["sum"],
      },
      takeaway: "**X + Y**가 Z보다 1년 길다.",
      narration: "기존 방식으로 보낸 마지막 기록도 10년간 보호해야 한다. X + Y는 16년이므로 가정한 15년을 1년 넘는다.",
      mentions: ["X + Y"],
    },
    {
      label: "줄이기",
      title: "목록 조사에 걸리는 시간을 줄여 본다",
      subtitle: "10 + 4 = 14년",
      diagram: {
        nodes: [X(), Y(), Z(), SUM("muted"), LATE, FIX],
        edges: [{ from: "x", to: "y", dir: "none" }, { from: "y", to: "sum", dir: "none" }, { from: "late", to: "fix" }],
        highlight: ["fix"],
      },
      takeaway: "**Y를 4년으로** 줄이면 1년이 남는다.",
      narration: "Z를 15년으로 두면 16년은 1년 길다. 목록 조사를 자동화해 Y를 4년으로 줄이면 총 14년이 걸려 1년 여유가 생긴다.",
      mentions: ["Z를 15년으로", "Y를 4년으로"],
    },
  ],
};

const PROTO = (tone?: ShortNode["tone"]): ShortNode => ({ id: "proto", label: "프로토콜", role: "그룹·서명 설정", x: C[0], y: R[0], tone });
const CERT = (tone?: ShortNode["tone"]): ShortNode => ({ id: "cert", label: "인증서", role: "사슬·유효 기간", x: C[1], y: R[0], tone });
const LIB = (tone?: ShortNode["tone"]): ShortNode => ({ id: "lib", label: "라이브러리", role: "버전·런타임", x: C[0], y: R[1], tone });
const HW = (tone?: ShortNode["tone"]): ShortNode => ({ id: "hw", label: "하드웨어", role: "HSM·부트 롬", x: C[1], y: R[1], tone });
const DATA = (tone?: ShortNode["tone"]): ShortNode => ({ id: "data", label: "저장 데이터", role: "키 감싸기", x: C[0], y: R[2], tone });
const VENDOR = (tone?: ShortNode["tone"]): ShortNode => ({ id: "vendor", label: "외부 공급자", role: "SaaS·장비", x: C[1], y: R[2], tone });
const LIST = (role: string): ShortNode => ({ id: "list", label: "목록 표", role, x: C[0], y: R[3], w: 284, tone: "store" });

export const CRYPTO_INVENTORY_LAYERS_SHORT: ShortExplainerSpec = {
  id: "crypto-inventory-layers",
  tag: "암호 목록 조사 · 층",
  question: "어떤 자산을 기록할까?",
  scenes: [
    {
      label: "프로토콜",
      title: "제품의 프로토콜 설정을 읽는다",
      subtitle: "TLS·SSH·IPsec",
      diagram: {
        nodes: [PROTO("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "list", dashed: true }],
        highlight: ["proto"],
      },
      takeaway: "**프로토콜**별로 허용한 방식을 적는다.",
      narration: "TLS, SSH, IPsec 같은 프로토콜 설정에서 키 교환 그룹과 서명 방식을 확인한다. 이 목록은 먼저 연결에 쓰는 항목부터 보여 준다.",
      mentions: ["프로토콜"],
    },
    {
      label: "인증서",
      title: "인증서의 발급 기관과 만료일을 기록한다",
      subtitle: "서명 알고리즘과 유효 기간",
      diagram: {
        nodes: [PROTO("base"), CERT("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "proto", to: "list", dashed: true }],
        highlight: ["cert"],
      },
      takeaway: "**인증서**를 언제 갱신할지 알 수 있다.",
      narration: "서버의 인증서 사슬에서 서명 알고리즘과 발급 기관, 만료일을 읽는다. 다음에 갱신할 때 방식을 바꿀 수 있는지 살핀다.",
      mentions: ["인증서"],
    },
    {
      label: "라이브러리",
      title: "설치한 소프트웨어의 버전을 확인한다",
      subtitle: "런타임과 지원 목록",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }],
        highlight: ["lib"],
      },
      takeaway: "**라이브러리**가 새 방식을 지원해야 한다.",
      narration: "제품이 쓰는 라이브러리와 언어 런타임의 버전을 기록한다. 설정에서 선택한 방식을 그 버전에서 쓸 수 있어야 한다.",
      mentions: ["라이브러리"],
    },
    {
      label: "하드웨어",
      title: "현장 갱신이 어려운 장비를 구분한다",
      subtitle: "보안 모듈, 스마트카드, 부트 롬",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("base"), HW("warn"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }, { from: "lib", to: "hw" }],
        highlight: ["hw"],
      },
      takeaway: "**하드웨어**의 수명과 교체일을 기록한다.",
      narration: "하드웨어에 들어간 검증 키를 바꿀 수 있는지 확인한다. 교체까지 오래 걸리는 장비는 일정에 일찍 올린다.",
      mentions: ["하드웨어"],
    },
    {
      label: "저장 데이터",
      title: "백업과 저장소에서 쓰는 키를 확인한다",
      subtitle: "기록을 보관할 기간",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("base"), HW("base"), DATA("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }, { from: "lib", to: "hw" }, { from: "hw", to: "data" }],
        highlight: ["data"],
      },
      takeaway: "**저장 데이터**의 보호 방식도 기록한다.",
      narration: "저장 데이터 중 오래 두는 백업부터 살펴본다. 데이터에 쓰는 키를 다른 키로 보호하는 방식인 키 감싸기와 보관 기간을 함께 적는다.",
      mentions: ["저장 데이터"],
    },
    {
      label: "공급자",
      title: "직접 확인할 수 없는 항목은 공급자에게 묻는다",
      subtitle: "여섯 범주의 결과를 모은다",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("base"), HW("base"), DATA("base"), VENDOR("accent"), LIST("여섯 범주를 한 표로 모음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }, { from: "lib", to: "hw" }, { from: "hw", to: "data" }, { from: "data", to: "vendor" }, { from: "vendor", to: "list" }],
        highlight: ["vendor"],
      },
      takeaway: "**외부 공급자**의 답을 같은 표에 더한다.",
      narration: "서비스형 소프트웨어와 구입한 장비의 설정을 직접 볼 수 없다면 외부 공급자에게 묻는다. 어떤 방식을 언제까지 지원하는지 답을 받아 목록 표에 적는다.",
      mentions: ["외부 공급자"],
    },
  ],
};
