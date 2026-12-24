import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: inequality(X+Y>Z) → layers(목록 조사의 층).
 * 첫째 그림의 숫자는 모두 설명용 가정: 비밀을 지킬 기간 X = 10년, 전환 기간 Y = 6년, 해독 기계까지 Z = 15년.
 *   X + Y = 16 > 15 → 1년 늦음. 전환을 4년으로 줄이면 10 + 4 = 14 < 15.
 * 둘째 그림은 목록 조사의 여섯 층(프로토콜, 인증서, 라이브러리, 하드웨어, 저장 데이터, 외부 공급자)을 한 층씩 더하고 맨 아래 목록 표에 모은다.
 */

const X = (tone?: ShortNode["tone"]): ShortNode => ({ id: "x", label: "비밀 기간 X", role: "10년(가정)", x: C[0], y: R[0], tone });
const Y = (tone?: ShortNode["tone"]): ShortNode => ({ id: "y", label: "전환 기간 Y", role: "6년(가정)", x: C[1], y: R[1], tone });
const Z = (tone?: ShortNode["tone"]): ShortNode => ({ id: "z", label: "기계 도착 Z", role: "(가정) 15년", x: C[0], y: R[2], tone: tone ?? "muted" });
const SUM = (tone?: ShortNode["tone"]): ShortNode => ({ id: "sum", label: "X + Y", role: "10 + 6 = 16년", x: C[1], y: R[2], tone });
const LATE: ShortNode = { id: "late", label: "Z를 15년으로", role: "1년 늦음", x: C[0], y: R[3], tone: "warn" };
const FIX: ShortNode = { id: "fix", label: "Y를 4년으로", role: "14년이라 제때", x: C[1], y: R[3], tone: "store" };

export const MIGRATION_INEQUALITY_SHORT: ShortExplainerSpec = {
  id: "migration-x-plus-y",
  tag: "전환 일정 · X + Y > Z",
  question: "언제까지 바꿔야 늦지 않다는 것은 어떻게 계산할까?",
  scenes: [
    {
      label: "X",
      title: "지킬 기간 X가 있습니다",
      subtitle: "이 데이터가 얼마나 오래 비밀이어야 하나",
      diagram: {
        nodes: [X("accent")],
        marks: [
          { x: 2, y: 112, text: "오늘", tone: "muted", anchor: "start" },
          { x: 286, y: 112, text: "X년 뒤", tone: "muted", anchor: "end" },
        ],
        highlight: ["x"],
      },
      takeaway: "먼저 **비밀 기간 X**를 정합니다",
      narration: "고객 기록처럼 오래 비밀이어야 하는 데이터가 있다고 하고 그 기간을 비밀 기간 X, 곧 10년으로 가정합니다. 데이터마다 다르고 이 값이 클수록 일찍 움직여야 합니다.",
      mentions: ["비밀 기간 X"],
    },
    {
      label: "Y",
      title: "바꾸는 데 걸리는 기간 Y가 있습니다",
      subtitle: "조사, 시범, 전환을 모두 합친 기간",
      diagram: {
        nodes: [X(), Y("accent")],
        edges: [{ from: "x", to: "y", dir: "none" }],
        highlight: ["y"],
      },
      takeaway: "전환에도 **전환 기간 Y**가 듭니다",
      narration: "목록 조사에 2년, 시범에 2년, 실제 전환에 2년이 걸린다고 가정하면 전환 기간 Y는 6년입니다. 이 기간 동안에도 데이터는 계속 오가며 쌓입니다.",
      mentions: ["전환 기간 Y"],
    },
    {
      label: "Z",
      title: "공격 기계가 언제 오는지는 모릅니다",
      subtitle: "Z는 추정이 아니라 물음표입니다",
      diagram: {
        nodes: [X(), Y(), Z("accent")],
        edges: [{ from: "x", to: "y", dir: "none" }, { from: "y", to: "z", dashed: true }],
        highlight: ["z"],
      },
      takeaway: "**기계 도착 Z**는 알 수 없어 가정으로 둡니다",
      narration: "암호를 푸는 양자컴퓨터가 오는 시점 Z는 아무도 모릅니다. 여기서는 15년으로 가정하지만 계산의 요점은 Z를 맞히는 것이 아니라 X와 Y가 Z 안에 들어가는지 보는 것입니다.",
      mentions: ["기계 도착 Z"],
    },
    {
      label: "합",
      title: "X와 Y를 더한 값이 Z보다 길면 이미 늦습니다",
      subtitle: "지금 녹음된 통신은 X년 뒤까지 비밀이어야 합니다",
      diagram: {
        nodes: [X(), Y(), Z(), SUM("accent")],
        edges: [{ from: "x", to: "y", dir: "none" }, { from: "y", to: "sum", dir: "none" }, { from: "z", to: "sum", dashed: true, dir: "both" }],
        highlight: ["sum"],
      },
      takeaway: "**X + Y**가 Z보다 길면 이미 늦습니다",
      narration: "전환이 끝나는 때가 Y년 뒤이고 그 뒤에도 X년을 비밀로 둬야 하므로 필요한 기간은 X 더하기 Y입니다. 10 더하기 6은 16년이라 Z가 15년이면 1년 모자랍니다.",
      mentions: ["X + Y"],
    },
    {
      label: "줄이기",
      title: "X와 Y 가운데 큰 것부터 줄입니다",
      subtitle: "Y를 4년으로 줄이면 14년",
      diagram: {
        nodes: [X(), Y(), Z(), SUM("muted"), LATE, FIX],
        edges: [{ from: "x", to: "y", dir: "none" }, { from: "y", to: "sum", dir: "none" }, { from: "late", to: "fix" }],
        highlight: ["fix"],
      },
      takeaway: "**Y를 4년으로** 줄이면 같은 Z에서 제때입니다",
      narration: "Z를 15년으로 두면 16년은 1년 늦습니다. 목록 조사를 자동화해 Y를 4년으로 줄이면 10 더하기 4는 14년으로 제때가 됩니다. X는 데이터가 정하고 Y는 준비가 정합니다.",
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
  question: "어디에 어떤 암호가 있는지 찾으려면 어느 층을 훑어야 할까?",
  scenes: [
    {
      label: "프로토콜",
      title: "먼저 프로토콜 설정을 봅니다",
      subtitle: "TLS·SSH·IPsec의 그룹과 서명 목록",
      diagram: {
        nodes: [PROTO("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "list", dashed: true }],
        highlight: ["proto"],
      },
      takeaway: "**프로토콜** 설정이 가장 먼저 보이는 층입니다",
      narration: "TLS, SSH, IPsec 설정에는 키 교환 그룹과 서명 알고리즘 목록이 있어 가장 쉽게 읽힙니다. 하지만 이것은 연결이 쓰는 암호만 보여 주는 첫 층입니다.",
      mentions: ["프로토콜"],
    },
    {
      label: "인증서",
      title: "인증서와 키의 사슬을 봅니다",
      subtitle: "서명 알고리즘, 유효 기간, 발급자",
      diagram: {
        nodes: [PROTO("base"), CERT("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "proto", to: "list", dashed: true }],
        highlight: ["cert"],
      },
      takeaway: "**인증서**의 서명과 유효 기간을 따로 셉니다",
      narration: "서버가 내는 인증서 사슬의 서명 알고리즘과 만료일, 발급 기관을 모읍니다. 갱신 일정이 곧 교체 기회라 유효 기간이 긴 것이 먼저 눈에 들어옵니다.",
      mentions: ["인증서"],
    },
    {
      label: "라이브러리",
      title: "라이브러리와 런타임이 지원하는 것을 봅니다",
      subtitle: "버전이 낡으면 새 알고리즘이 없습니다",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }],
        highlight: ["lib"],
      },
      takeaway: "**라이브러리** 버전이 가능한 것을 정합니다",
      narration: "설정에 새 그룹을 적어도 라이브러리와 언어 런타임이 모르면 소용이 없습니다. 어떤 버전이 어디에 깔려 있는지가 이 층의 목록입니다.",
      mentions: ["라이브러리"],
    },
    {
      label: "하드웨어",
      title: "고치기 어려운 하드웨어를 따로 모읍니다",
      subtitle: "보안 모듈, 스마트카드, 부트 롬",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("base"), HW("warn"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }, { from: "lib", to: "hw" }],
        highlight: ["hw"],
      },
      takeaway: "**하드웨어**는 갱신이 어려워 먼저 일정에 올립니다",
      narration: "보안 모듈, 스마트카드, 부트 롬의 검증 키는 현장에서 바꾸기 어렵습니다. 오래 쓰는 장비일수록 이 층이 전환의 가장 긴 줄이 됩니다.",
      mentions: ["하드웨어"],
    },
    {
      label: "저장 데이터",
      title: "저장된 데이터의 키 감싸기를 봅니다",
      subtitle: "백업과 저장소 암호화의 키가 어떻게 보호되나",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("base"), HW("base"), DATA("accent"), LIST("층마다 한 줄씩 적음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }, { from: "lib", to: "hw" }, { from: "hw", to: "data" }],
        highlight: ["data"],
      },
      takeaway: "**저장 데이터**의 키 감싸기도 같은 목록에 넣습니다",
      narration: "저장소와 백업은 긴 시간 보관되어 지금 녹음된 통신과 같은 위험을 집니다. 데이터 키를 감싸는 키가 어떤 알고리즘인지가 이 층에서 찾는 것입니다.",
      mentions: ["저장 데이터"],
    },
    {
      label: "공급자",
      title: "외부 공급자와 장비는 물어서 모읍니다",
      subtitle: "내가 설정할 수 없는 암호",
      diagram: {
        nodes: [PROTO("base"), CERT("base"), LIB("base"), HW("base"), DATA("base"), VENDOR("accent"), LIST("여섯 층을 한 표로 모음")],
        edges: [{ from: "proto", to: "cert" }, { from: "cert", to: "lib" }, { from: "lib", to: "hw" }, { from: "hw", to: "data" }, { from: "data", to: "vendor" }, { from: "vendor", to: "list" }],
        highlight: ["vendor"],
      },
      takeaway: "**외부 공급자**에게는 질문으로 목록을 얻습니다",
      narration: "서비스형 소프트웨어와 사들인 장비의 암호는 내가 설정을 읽을 수 없습니다. 어떤 알고리즘을 쓰고 언제 바꿀 계획인지 공급자에게 물어 목록을 채웁니다.",
      mentions: ["외부 공급자"],
    },
  ],
};
