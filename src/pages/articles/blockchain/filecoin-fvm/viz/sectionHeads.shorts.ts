import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: number, row: number, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

function diagram(links: readonly (readonly [string, string])[], nodes: ShortNode[], highlight: string[]): ShortDiagram {
  const ids = new Set(nodes.map(item => item.id));
  const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
  return { nodes, edges, highlight, pulses: edges.slice(-1).map(edge => ({ ...edge, kind: "request" as const })) };
}

// machine-context
const msg = node("msg", 0, 0, "호출 메시지", "bytes가 같음", "accent");
const s0 = node("s0", 1, 0, "초기 상태", "root S₀", "store");
const vm = node("vm", 0, 1, "Machine", "실행 인스턴스");
const chain = node("chain", 1, 1, "chain 문맥", "epoch·fee");
const out = node("out", 0, 2, "실행 결과", "다를 수 있다", "accent");
const rules = node("rules", 1, 2, "실행 규칙", "판본·manifest");
const contextLinks = [["msg", "vm"], ["s0", "vm"], ["chain", "vm"], ["vm", "out"], ["rules", "out"]] as const;

export const CONTEXT_HEAD: ShortExplainerSpec = {
  id: "fvm-context",
  tag: "실행 문맥",
  question: "무엇을 맞춰야 같을까?",
  scenes: [
    {
      label: "요청", title: "message bytes가 같으면 충분할까", subtitle: "Machine이 요청을 받는다",
      diagram: diagram(contextLinks, [msg, vm], ["msg", "vm"]),
      takeaway: "**호출 메시지**만으로는 결과를 못 정한다.",
      narration: "호출 메시지의 bytes가 같아도 Machine이 무엇 위에서 돌리는지에 따라 결과가 달라질 수 있다.",
      mentions: ["호출 메시지", "Machine"],
    },
    {
      label: "입력", title: "장부와 chain 값을 함께 받는다", subtitle: "초기 상태와 문맥",
      diagram: diagram(contextLinks, [msg, vm, s0, chain], ["s0", "chain"]),
      takeaway: "**초기 상태**와 chain 문맥도 입력이다.",
      narration: "초기 상태 root S₀, epoch, base fee, circulating supply를 chain 문맥으로 함께 받는다.",
      mentions: ["초기 상태", "chain 문맥", "S₀"],
    },
    {
      label: "규칙", title: "규칙과 저장소까지 고정한다", subtitle: "판본·manifest·blockstore",
      diagram: diagram(contextLinks, [msg, vm, s0, chain, rules, out], ["rules"]),
      takeaway: "**실행 규칙**이 다르면 실행 결과도 다를 수 있다.",
      narration: "network version, built-in actor manifest, blockstore까지 실행 규칙 쪽에 고정해야 실행 결과를 비교할 수 있다.",
      mentions: ["실행 규칙", "실행 결과", "manifest"],
      textOnly: ["blockstore"],
    },
  ],
};

// actor-bundle
const name = node("name", 0, 0, "actor 이름", "account 등", "accent");
const manifest = node("manifest", 0, 1, "manifest", "판본 1·root B", "store");
const cid = node("cid", 1, 1, "code CID", "내용 식별자", "accent");
const wasm = node("wasm", 1, 0, "Wasm 코드", "blockstore");
const bundle = node("bundle", 1, 2, "새 bundle", "upgrade 때");
const user = node("user", 0, 3, "사용자 계약", "EVM contract");
const fevm = node("fevm", 1, 3, "FEVM 경로", "외부 runtime", "accent");
const bundleLinks = [["name", "manifest"], ["manifest", "cid"], ["cid", "wasm"], ["bundle", "cid"], ["user", "fevm"]] as const;

export const BUNDLE_HEAD: ShortExplainerSpec = {
  id: "fvm-manifest",
  tag: "actor 코드",
  question: "어떤 code를 불렀나?",
  scenes: [
    {
      label: "이름", title: "이름만으로는 코드를 모른다", subtitle: "manifest에서 찾는다",
      diagram: diagram(bundleLinks, [name, manifest], ["name", "manifest"]),
      takeaway: "**manifest**가 이름을 해석하는 표다.",
      narration: "account 같은 actor 이름은 고정한 판본의 manifest에서 찾는다. 고정한 구현은 manifest 판본 1만 받는다.",
      mentions: ["actor 이름", "manifest"],
    },
    {
      label: "식별", title: "이름이 code CID로 바뀐다", subtitle: "빠진 이름이 있으면 준비 실패",
      diagram: diagram(bundleLinks, [name, manifest, cid], ["cid"]),
      takeaway: "**code CID**가 실행할 코드를 가리킨다.",
      narration: "root의 block을 못 찾거나 필수 이름이 빠지면 Machine 준비가 실패한다. 성공하면 이름이 code CID에 이어진다.",
      mentions: ["code CID"],
      textOnly: ["Machine"],
    },
    {
      label: "읽기", title: "CID의 코드를 저장소에서 읽는다", subtitle: "Wasm module 불러오기",
      diagram: diagram(bundleLinks, [name, manifest, cid, wasm], ["wasm"]),
      takeaway: "**Wasm 코드**는 blockstore에서 읽는다.",
      narration: "그 CID의 Wasm 코드를 blockstore에서 읽어 실행한다. CID가 같다는 것이 source 감사나 안전성을 증명하지는 않는다.",
      mentions: ["Wasm 코드", "blockstore"],
    },
    {
      label: "교체", title: "upgrade가 같은 이름의 코드를 바꾼다", subtitle: "판본과 root를 함께 기록",
      diagram: diagram(bundleLinks, [name, manifest, cid, wasm, bundle], ["bundle", "cid"]),
      takeaway: "**새 bundle**은 다른 code CID를 가리킬 수 있다.",
      narration: "network upgrade가 새 bundle을 적용하면 같은 이름이 다른 code CID를 가리킬 수 있다.",
      mentions: ["새 bundle", "code CID"],
    },
    {
      label: "사용자", title: "사용자 계약은 다른 길로 실행한다", subtitle: "FIP-0030 Final 기준",
      diagram: diagram(bundleLinks, [name, manifest, cid, wasm, bundle, user, fevm], ["user", "fevm"]),
      takeaway: "**사용자 계약**은 **FEVM 경로**로 실행한다.",
      narration: "native user-defined Wasm actor는 현재 mainnet에 배포할 수 없다. 사용자 계약인 EVM contract는 FEVM 경로를 쓴다.",
      mentions: ["사용자 계약", "FEVM 경로", "EVM contract"],
    },
  ],
};

// machine-flush
const m1 = node("m1", 0, 0, "m₁ 적용", "첫 message", "accent");
const r1 = node("r1", 1, 1, "영수증 R₁", "m₁ 결과", "store");
const m2 = node("m2", 0, 1, "m₂ 적용", "Σ₁에서 시작");
const r2 = node("r2", 1, 2, "영수증 R₂", "m₂ 결과", "store");
const flush = node("flush", 0, 2, "flush()", "호출자가 부름", "accent");
const root = node("root", 0, 3, "Sfinal", "state root", "store");
const flushLinks = [["m1", "r1"], ["m1", "m2"], ["m2", "r2"], ["m2", "flush"], ["flush", "root"]] as const;

export const FLUSH_HEAD: ShortExplainerSpec = {
  id: "fvm-flush",
  tag: "마지막 flush",
  question: "root는 언제 생길까?",
  scenes: [
    {
      label: "첫 건", title: "첫 message는 영수증을 남긴다", subtitle: "아직 root는 없다",
      diagram: diagram(flushLinks, [m1, r1], ["m1", "r1"]),
      takeaway: "**영수증 R₁**에는 state root가 없다.",
      narration: "m₁ 적용이 끝나면 영수증 R₁이 나온다. 최종 state root는 아직 계산하지 않는다.",
      mentions: ["영수증 R₁"],
      textOnly: ["state root"],
    },
    {
      label: "다음 건", title: "다음 message가 이어서 본다", subtitle: "working state를 넘긴다",
      diagram: diagram(flushLinks, [m1, r1, m2, r2], ["m2", "r2"]),
      takeaway: "**m₂ 적용**은 앞의 상태에서 시작한다.",
      narration: "m₂ 적용은 m₁까지 반영한 working state Σ₁을 보고, 자기 영수증 R₂를 만든다.",
      mentions: ["m₂ 적용", "영수증 R₂"],
    },
    {
      label: "flush", title: "모두 적용한 뒤 flush를 부른다", subtitle: "state tree를 기록한다",
      diagram: diagram(flushLinks, [m1, r1, m2, r2, flush], ["flush"]),
      takeaway: "**flush()**는 호출자가 따로 부른다.",
      narration: "모든 message를 적용한 뒤 호출자가 flush()를 부르면 state tree가 blockstore에 기록된다.",
      mentions: ["flush()"],
    },
    {
      label: "root", title: "이때 최종 state root가 나온다", subtitle: "chain 선택과는 별개",
      diagram: diagram(flushLinks, [m1, r1, m2, r2, flush, root], ["root"]),
      takeaway: "**Sfinal**은 flush가 돌려주는 root다.",
      narration: "flush가 Sfinal을 돌려준다. 이것이 chain finality나 fork choice를 정하지는 않는다.",
      mentions: ["Sfinal"],
    },
  ],
};
