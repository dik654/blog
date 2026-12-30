import {
  B300_SWITCHLESS_SOURCE_LINKS,
  SWITCHLESS_REQUIRED_ENV,
} from "@/content/b300-switchless-network";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import GidPrefixViz from "./viz/GidPrefixViz";

export default function Nccl() {
  return (
    <section id="nccl" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        NCCL은 상대 링크에 맞는 로컬 GID를 선택해야 한다
      </h2>
        <div className="not-prose my-6">
          <GidPrefixViz />
        </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          일반 switched fabric에서는 NIC 하나의 routable GID로 여러 peer에 닿는다.
          그런데 여기서는 node pair의 logical link 둘이 각각 독립된 /30이라,
          local preference만으로 GID를 고르면 상대와 다른 subnet을 골라 QP
          생성이 실패할 수 있다.
        </p>
        <div id="peer-aware-gid-selection" className="scroll-mt-24">
        <div className="not-prose my-6 grid gap-3 md:grid-cols-3 text-sm">
          {[
            "remote GID에서 IPv4 추출",
            "local GID table에서 같은 /30의 RoCE v2 entry 검색",
            "sender·receiver가 해당 GID로 QP 생성",
          ].map((item, index) => (
            <div key={item} className="rounded-lg border bg-card p-4">
              <span className="text-xs font-bold text-primary">
                {index + 1}
              </span>
              <p className="mt-2">{item}</p>
            </div>
          ))}
        </div>
        </div>
        <p className="leading-7">
          표준 NCCL에는 상대 주소에 맞춰 local GID를 다시 고르는 옵션이 없어서
          이런 망에는 peer-aware 선택이 따로 필요하다. 비교 prefix가 /16이면
          같은 node pair의 /30 logical link 둘이 둘째 octet이 같아 구분되지
          않으므로, 이 글의 주소 계약은 비교 단위를 /30으로 고정한다.
        </p>
        <ExplainedFormula
          question="상대 장치에 닿을 수 있는 로컬 RoCE v2 GID를 어떻게 고를까?"
          idea={
            <p>
              Remote GID에서 IPv4를 복원한 다음, local GID table에서 IPv4 family와
              설정한 RoCE v2, /30 network가 모두 맞는 entry만 후보로 남긴다.
              구현은 table을 순회해 첫 후보의 index를 쓴다고 가정한다.
            </p>
          }
          formula={String.raw`\begin{aligned}
            \mathcal N_{30}(x) &= \mathrm{net}_{30}(ip(x)) \\
            g\in\mathcal C(r)\quad &\Longleftrightarrow\quad f(g)=f(r)=\mathrm{IPv4} \\
            &\land\ v(g)=2\land\mathcal N_{30}(g)=\mathcal N_{30}(r) \\
            g^* &= \operatorname{first}(\mathcal C(r))
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            \mathcal N_{30}(x) &= \underbrace{\mathrm{net}_{30}(ip(x))}_{\text{GID의 IPv4에 /30 mask}} \\
            g\in\mathcal C(r)\quad &\Longleftrightarrow\quad \underbrace{f(g)=f(r)=\mathrm{IPv4}}_{\text{IPv4-mapped GID}} \\
            &\land\ \underbrace{v(g)=2}_{\text{local entry가 RoCE v2}}\land\underbrace{\mathcal N_{30}(g)=\mathcal N_{30}(r)}_{\text{같은 logical link}} \\
            g^* &= \underbrace{\operatorname{first}(\mathcal C(r))}_{\text{첫 후보의 index}}
          \end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal N_{30}(x) = \underbrace{\mathrm{net}_{30}(ip(x))}_{\substack{\text{GID의 IPv4에}\\[2pt]\text{/30 mask}}}\\[9pt]g\in\mathcal C(r)\\[6pt]\Longleftrightarrow\quad \underbrace{f(g)=f(r)=\mathrm{IPv4}}_{\text{IPv4-mapped GID}}\\[9pt]\land\ \underbrace{v(g)=2}_{\substack{\text{local entry가}\\[2pt]\text{RoCE v2}}}\\[8pt]\land\underbrace{\mathcal N_{30}(g)=\mathcal N_{30}(r)}_{\substack{\text{같은 logical}\\[2pt]\text{link}}}\\[9pt]g^* = \underbrace{\operatorname{first}(\mathcal C(r))}_{\text{첫 후보의 index}}\end{gathered}`}
          operations={[
  { expression: String.raw`\mathrm{net}_{30}(ip(x))`, annotation: ["GID에서 IPv4를 복원해 /30 network로","cable 하나가 network 하나가 되도록"] },
  { expression: String.raw`\begin{gathered}f(g)=f(r)=\mathrm{IPv4},\\[4pt]v(g)=2\end{gathered}`, annotation: ["IPv4-mapped remote와 local entry를 비교하고","local GID는 설정한 RoCE v2여야 후보다"] },
  { expression: String.raw`\mathcal N_{30}(g)=\mathcal N_{30}(r)`, annotation: ["remote와 같은 /30의 local GID만 남김","기본 /16이면 두 logical link가 한 후보 집합에"] },
  { expression: String.raw`\operatorname{first}(\mathcal C(r))`, annotation: ["구현이 GID table 순회 중 첫 후보를 쓴다고 가정","/30이면 후보가 정확히 cable 하나"] },
]}
          terms={[
            { symbol: "r", name: "remote GID", description: "QP를 연결하려는 peer가 교환한 remote RoCE GID다." },
            { symbol: "g", name: "local GID entry", description: "현재 HCA port의 GID table에서 검사 중인 local entry다." },
            { symbol: "f(\\cdot)", name: "address family", description: "GID에서 비교할 주소가 IPv4-mapped form인지 나타낸다." },
            { symbol: "v(\\cdot)", name: "RoCE version", description: "이 구성에서 IPv4-mapped UDP/IP path인 RoCE v2인지 나타낸다." },
            { symbol: "\\mathcal N_{30}(\\cdot)", name: "/30 network prefix", description: "GID에서 복원한 IPv4 주소에 /30 mask를 씌운 network identity다." },
            { symbol: "\\mathcal C(r)", name: "matching candidates", description: "Remote와 같은 /30에 속하는 local RoCE v2 GID 집합이다." },
          ]}
          assumptions={[
            "Netdev IP가 GID table에 반영됐고, local·remote의 IPv4 byte order를 똑같이 해석한다.",
            "logical 400G link마다 고유한 /30을 배정해 matching candidate를 해당 path로 좁힌다.",
            "비교 prefix 설정과 topology manifest가 같은 revision을 쓴다.",
          ]}
          interpretation="노드 3↔7의 10.137.1.0/30과 10.137.2.0/30은 /16에서는 같은 후보 집합이다. /30은 후보를 logical link 하나로 좁혀 first-match 구현이 의도한 path를 고르게 한다."
        />
        <h3 id="nccl-rail-contract" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">
          주소를 고르는 단계와 HCA·레일을 고르는 단계는 다르다
        </h3>
        <div
          data-viz="switchless-nccl-env-ledger"
          className="not-prose my-6 overflow-hidden rounded-lg border border-border/70"
        >
          <div className="hidden grid-cols-[15rem_5rem_1fr] gap-4 border-b bg-muted/25 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
            <span>환경 변수</span><span>값</span><span>역할</span>
          </div>
          <div className="divide-y divide-border/70">
            {SWITCHLESS_REQUIRED_ENV.map(([name, value, role]) => (
              <article key={name} className="grid min-w-0 gap-3 px-4 py-4 md:grid-cols-[15rem_5rem_1fr] md:gap-4">
                <div className="min-w-0"><span className="text-[11px] font-semibold text-muted-foreground md:hidden">환경 변수</span><p className="break-all font-mono text-sm font-semibold">{name}</p></div>
                <div><span className="text-[11px] font-semibold text-muted-foreground md:hidden">값</span><p className="font-mono text-sm">{value}</p></div>
                <div className="min-w-0"><span className="text-[11px] font-semibold text-muted-foreground md:hidden">역할</span><p className="break-words text-sm text-muted-foreground">{role}</p></div>
              </article>
            ))}
          </div>
        </div>
        <p className="leading-7">
          주소가 맞아도 다른 adapter를 열면 실패한다. `NCCL_IB_HCA` allowlist에는
          NCCL 문서가 권장하는 exact-match prefix
          `=`를 써서 `mlx5_1`이 `mlx5_10`까지 우연히 고르지 않게 한다.
          `NCCL_CROSS_NIC=0`도 “연결되지 않은 NIC를 차단”하는 옵션이 아니라, 같은
          ring/tree에서 rail을 유지하는 topology 선택이다.
        </p>
        <div id="paper-switchless-patch" className="scroll-mt-24">
          <p className="rounded-lg border p-4 text-sm leading-6">
            remote IPv4 subnet과 같은 local GID를 sender·receiver 양쪽에서 다시
            찾는 방식은 이 글이 설명을 위해 세운 설계 가정이다. 표준 NCCL이
            보장하는 동작이 아니므로, 적용하려면 쓰는 NCCL revision에서 직접 구현하고
            검증해야 한다.
          </p>
        </div>
        <div id="paper-nccl-env" className="scroll-mt-24">
          <CitationBlock source={B300_SWITCHLESS_SOURCE_LINKS.nccl.label} citeKey={5} href={B300_SWITCHLESS_SOURCE_LINKS.nccl.href}>
            NCCL_IB_HCA는 prefix match를 하므로 `=` exact-match 형식을 쓸 수
            있고, NCCL_CROSS_NIC=0은 ring/tree에서 같은 NIC rail을 유지하려는
            정책이다. 둘 다 peer-aware GID 선택을 대신하지 못한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
