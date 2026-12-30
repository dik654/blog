import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW, ENVIRONMENT, OWNERSHIP, RECOVERY, METRICS, DECISION, EVIDENCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CitationBlock } from "@/components/ui/citation-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import RethTxpoolLocator, { RethTxpoolMapReturn } from "../reth-txpool/RethTxpoolLocator";
import { rethTxpoolV281Tree } from "../reth-txpool/fileTree";
import { RETH_TXPOOL_PROJECT_META, rethTxpoolCodeRefs } from "../reth-txpool/modernCodeRefs";
import RethTxpoolValidationViz from "./viz/RethTxpoolValidationViz";
import NonceLifecycleViz from "./viz/NonceLifecycleViz";
import ReplacementBumpViz from "./viz/ReplacementBumpViz";
import SameSizeReceiptViz from "./viz/SameSizeReceiptViz";

const LABEL = ({ children }: { children: ReactNode }) => <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">블록이 바뀌면 T7이 T8 앞으로 돌아올까?</h2>
        <ShortExplainer spec={OVERVIEW} />
        <p className="text-lg leading-8"><LABEL>A</LABEL>앨리스(Alice)가 보낸 거래 T7이 블록에 들어가면 그다음 거래 T8의 차례가 온다. 그런데 기준 블록이 바뀌어 T7이 옛 블록에만 남았다. 새 상태에서도 T7이 유효하다면 거래 대기열(TxPool)은 어떤 순서로 두 거래를 보여 줘야 할까?</p>
        <RethTxpoolLocator current="reth-txpool-validation" />
        <p>격리한 시험 환경에 같은 거래와 블록 변화를 순서대로 넣고 기준판과 변경판이 어떤 거래를 받거나 거부하는지 대조한다. 검사 결과와 기다리는 이유, 블록을 조립하는 빌더가 거래를 보는 순서를 각각 기록한다. 수수료 조건 변화와 블록 포함, 체인 재구성(reorg), 재시작도 시험 대상이다. 여기서는 실험 계획을 세운다. 운영에 적용할지는 아직 결정하지 않았다.</p>
        <RethTxpoolValidationViz />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실행 파일부터 거래 도착 순서까지 여섯 가지 조건을 맞춘다</h2>
        <ShortExplainer spec={ENVIRONMENT} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">영역</th><th className="px-3 py-3">고정할 값</th><th className="px-3 py-3">비교에서 맡는 역할</th></tr></thead><tbody>{[
          ["실행 파일", "Reth v2.8.1 · 소스 d763342… · 빌드 기능", "검사기와 대기열, 상태 갱신을 맡은 코드"],
          ["체인", "ChainSpec 식별값 · 활성 포크 · 최초 블록", "허용되는 거래 유형과 다음 블록의 수수료 조건"],
          ["정책", "PoolConfig · PriceBumpConfig · 로컬과 비공개 거래 전파 설정 · 바이트 한도", "거래 보관과 교체, 제거 조건"],
          ["블록 일정", "블록 해시 · 바뀐 계정 · 기본 수수료와 블롭 수수료 · 교체된 분기", "거래를 다시 분류할 때 읽는 상태"],
          ["시험 자료", "거래 원본 바이트 · 출처 · 도착 순서 · 블롭 첨부 자료", "접수 순서의 일치 여부"],
          ["실행 환경", "CPU · RAM · 검증 작업 · 빌더 속성", "정확성을 확인한 뒤 자원 사용량 비교"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>O</LABEL>기준은 Reth v2.8.1 태그의 커밋 <code className="break-all">d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>이다. 예전 v1.x의 설명용 합성 코드나 계속 바뀌는 main 브랜치의 기본 설정은 비교에서 제외한다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래를 판정하고 자리를 옮기고 기록하는 쪽을 구분한다</h2>
        <ShortExplainer spec={OWNERSHIP} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[46rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">상태를 관리하는 주체</th><th className="px-3 py-3">관측자·소비자</th></tr></thead><tbody>{[
          ["거래 검사 결과 · Valid, Invalid, Error", "TransactionValidator", "RPC와 P2P의 결과, 측정 지표"],
          ["발신자별 순서와 교체, 대기 칸", "TxPool 쓰기 잠금 아래 있는 내부 대기열", "사건 기록과 RPC 조회"],
          ["기준 블록, 바뀐 계정과 다음 수수료", "기준 체인 상태를 갱신하는 작업", "검사기와 대기 칸을 갱신하는 쪽"],
          ["빌더가 보는 순서", "BestTransactions 반복자와 빌더", "페이로드 지표와 실행 기록"],
          ["대기열 한도와 배포 상태", "고정 설정, 결정 기록(ADR), 배포 절차", "운영 화면"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>A</LABEL>결과를 모으는 프로그램은 거래의 칸을 바꾸거나 거래를 제거하지 않는다. 다른 작업이 거부된 거래(Invalid)를 다시 넣거나 한도를 계속 바꾸면 어느 쪽에서 결과가 달라졌는지 가릴 수 없다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("validation-outcome", rethTxpoolCodeRefs["validation-outcome"])} /><span className="text-xs text-muted-foreground">접수 결과 기록 · pool/mod.rs L571–637</span><CodeViewButton onClick={() => sidebar.open("reorg-reinjection", rethTxpoolCodeRefs["reorg-reinjection"])} /><span className="text-xs text-muted-foreground">기준 블록 갱신 · maintain.rs L382–435</span></div>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 두 건이라도 T7의 자리와 T8의 순서를 확인한다</h2>
        <SameSizeReceiptViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["입력", "원본 해시, 출처, 도착 순서, 유형과 크기"],
          ["검사", "판정과 이유, 상태를 읽은 블록과 해시"],
          ["대기열", "발신자와 순번, 대기 칸, 교체와 제거"],
          ["빌더", "조회된 순서, 블록 포함과 재구성 기록"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>대기열에는 거래가 기다리는 이유에 따라 나뉜 칸(subpool)이 있다. Pending은 빌더가 바로 읽을 수 있는 후보를 담는다. BaseFee에는 순번은 맞지만 수수료 상한이 현재 기본 수수료에 못 미쳐 기다리는 거래가 들어간다.</p>
        <p>앨리스가 보낸 T7과 T8의 순번(nonce)은 각각 7과 8이다. 두 대기열의 거래 수가 같아도 T7이 BaseFee 대신 Pending에 들어갔다면 결과가 다르다. 별개의 예로 T8이 T7보다 먼저 빌더에게 보인 경우도 있다. 실험 02와 05에서 이 거래들을 다시 살펴본다.</p>
        <p>연습 문제에서는 기본 수수료가 42에서 20.5로 내린다고 가정한다. T7의 상한이 처음에는 기본 수수료에 못 미치다가 나중에 조건을 충족한다면 다른 조건도 확인한 뒤 T7을 BaseFee에서 Pending으로 옮긴다. T7이 블록에 들어가면 T8이 앞에 선다.</p>
        <p>거래 해시를 기준으로 사건의 순서와 이유, 선행 거래와의 관계를 이어 적는다. 이 글에서 기준 기록(golden receipt)은 실험에서 직접 만드는 대조표다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래가 들어오고 기준 블록이 바뀔 때마다 순서를 대조한다</h2>
        <NonceLifecycleViz />
        <ReplacementBumpViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 접수 결과", "서명이나 체인 ID가 맞지 않거나 크기 제한을 넘으면 Invalid, 상태 공급자에 문제가 있으면 Error로 기록하는지 확인한다. 어느 쪽도 대기열에 남지 않아야 한다."],
          ["02 · 앞 순번", "앨리스의 T8을 T7보다 먼저 넣는다. T7이 들어오고 다른 조건도 맞으면 T8이 Queued에서 Pending으로 옮겨 가는지 본다."],
          ["03 · Replacement flood", "같은 sender·nonce 후보를 bump 경계 아래·같음·위로 반복해 하나만 남고 메모리 한도를 지키는지 봅니다. 경계와 딱 같은 후보의 수락 여부는 이 글이 정하지 않고, 기준 구현의 결과를 기대값으로 삼아 대조합니다."],
          ["04 · 수수료 조건", "기본 수수료와 블롭 수수료가 오르내릴 때 Pending·BaseFee·Blob 사이의 이동과 빌더가 먼저 읽는 거래를 대조한다."],
          ["05 · 블록 포함과 교체", "T7을 포함한 뒤 다음 순번이 8인지 확인한다. 기준 블록이 바뀌어 옛 블록에만 남은 T7을 새 상태에서 다시 검사하고 T8과의 순서를 확인한다."],
          ["06 · 재시작과 상태 차이", "재시작했거나 추적할 수 있는 범위를 넘어 기준 블록이 바뀌면 변경된 계정을 다시 읽고 오래돼 유효하지 않은 거래를 제거하는지 확인한다."],
          ["07 · Resource pressure", "다수 sender, 한 sender 집중, blob sidecar bytes를 각각 늘려 count·byte limit과 descendant 재분류를 검사합니다."],
          ["08 · 빌더의 판정", "빌더가 반복자에서 받은 거래를 유효하지 않다고 표시했을 때 그 거래에 의존하는 같은 계정의 후속 거래가 그대로 노출되지 않는지 확인한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><LABEL>?</LABEL>거래 수, 동시성, 메모리 한도와 허용 가능한 admission 지연은 대상 환경에서 정해야 합니다. Public RPC나 운영 validator에 flood·reorg·process kill을 주입하지 않습니다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">분류나 한도가 어긋나면 입력을 제한하고 기준 상태에서 복구한다</h2>
        <ShortExplainer spec={RECOVERY} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "판정·순서·한도 차이"],
          ["제한", "공개 접수와 전파"],
          ["보존", "원본·사건·블록 일정"],
          ["복구", "이전 실행 파일과 설정"],
          ["재진입", "기준 상태에서 재검사"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>복구 기준은 검증한 체인의 최신 블록이다. 손상된 대기열을 그대로 복원하지 않는다. 원본 거래와 로컬 거래의 백업 정책을 확인한 뒤 이전 버전에서 다시 검사하고 분류한다. 이미 빌더에 넘긴 페이로드와 반환한 RPC 응답에 어떤 영향이 남았는지도 따로 추적한다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">정확성과 메모리 한도를 확인한 뒤 처리량을 잰다</h2>
        <ShortExplainer spec={METRICS} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["정확성", "검사 결과와 사유, 대기 칸과 빌더 조회 순서"],
          ["한도와 복구", "개수·바이트, 제거, 재시작과 이전 버전 복구"],
          ["처리", "초당 검증 건수(tx/s), 접수 지연 p50·p95·p99"],
          ["자원", "CPU와 RAM, 블롭 저장소, 빌더 대기 시간"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>M</LABEL>대상 장비에 실제와 같은 요청이 들어올 때의 측정값은 아직 없다. v2.8.1과 후보 설정 가운데 어느 쪽이 더 빠르거나 안정적인지도 아직 판단할 수 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">오분류가 한 건이라도 나오면 변경안을 기각한다</h2>
        <ShortExplainer spec={DECISION} />
        <div className="not-prose space-y-2 border-y border-border py-4 text-sm leading-6">
          <p><strong>현재 상태</strong> 실험 전인 제안 단계(proposed)다.</p>
          <p><strong>채택 조건</strong> 같은 거래와 블록 일정에서 검사 결과와 대기열 상태, 교체 여부, 빌더가 읽는 순서, 블록 교체 뒤 재등록이 기준판과 같아야 한다. 메모리 한도, 재시작, 이전 버전 복구, 서비스 목표(SLO)도 모두 충족해야 한다.</p>
          <p><strong>기각 조건</strong> 유효하지 않은 거래가 들어오거나 발신자의 순번이 뒤바뀌면 한 번만 발생해도 기각한다. 메모리 한도를 넘기거나 이전 버전으로 안전하게 되돌릴 수 없어도 마찬가지다.</p>
          <p><strong>재검토 조건</strong> Reth 버전이나 ChainSpec의 포크, 거래 유형, PriceBumpConfig, 대기열 한도, 블롭 형식, 빌더, 요청 양상이 바뀌면 다시 검토한다.</p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">구현에서 확인한 동작과 아직 측정하지 않은 값을 나눈다</h2>
        <ShortExplainer spec={EVIDENCE} />
        <CitationBlock source="Reth v2.8.1 · validator" citeKey={1} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/transaction-pool/src/validate/eth.rs"><p><LABEL>O</LABEL>거래 자체만 보는 검사와 상태를 읽는 검사, 판정과 전파를 구분하는 부분을 확인했다.</p><p><LABEL>M</LABEL>대상 환경의 검사 지연과 거부 사유별 분포는 아직 측정하지 않았다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · TxPool state and limits" citeKey={2} href="https://github.com/paradigmxyz/reth/tree/v2.8.1/crates/transaction-pool/src/pool"><p><LABEL>O</LABEL>발신자별 선행 관계, 네 가지 대기 칸, 교체와 제거, 빌더에게 후보를 내주는 반복자를 확인할 수 있다.</p><p>실제로 사용한 설정과 외부 빌더의 정책은 별도 기록이 필요하다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · maintenance" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/transaction-pool/src/maintain.rs"><p><LABEL>O</LABEL>블록 포함과 교체, 추적 범위를 벗어난 상태 차이, 오래된 거래의 제거와 옛 블록에만 있던 거래의 재등록을 확인했다.</p><p><LABEL>?</LABEL>대상 노드의 로컬 거래 백업과 재시작 절차는 실험 조건을 적은 문서에서 확인해야 한다.</p></CitationBlock>
      </section>

      <RethTxpoolMapReturn current="reth-txpool-validation" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethTxpoolCodeRefs} fileTrees={{ reth: rethTxpoolV281Tree }} projectMetas={RETH_TXPOOL_PROJECT_META} />
    </article>
  );
}
