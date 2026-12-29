import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_5, SECTION_6, SECTION_7, SECTION_8, SECTION_9, SECTION_10 } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation-block";
import DataAvailabilityLocator, { DataAvailabilityMapReturn } from "../da-theory/DataAvailabilityLocator";
import DataAvailabilityValidationViz from "./viz/DataAvailabilityValidationViz";
import PieceCoverageViz from "./viz/PieceCoverageViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-xs font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="mt-2 break-keep text-3xl font-bold">P7이 오지 않을 때 두 구현을 대조한다</h2>
        <DataAvailabilityValidationViz />
        <p className="text-lg leading-8"><Label>A</Label>앞 글에서 D1·P4·P6·P7을 받으면 원본을 되찾을 수 있었다. P7이 빠지면 어떻게 될까? 격리한 시험 환경에서 기존 구현과 변경안에 같은 D0~D3, 확장 조각, 노드 응답, 마감 시각과 장애 일정을 각각 재생한다. 조각의 진위와 인코딩, 가용성 판정부터 실제 복원, 재시작과 되돌리기까지 결과가 일치해야 성능을 비교한다.</p>
        <p><Link to="/cs/blockchain/da-theory#separation">진위와 인코딩, 가용성의 구분</Link>을 기준으로 삼는다. <Link to="/cs/blockchain/da-theory#eip4844">EIP-4844의 전체 수신</Link>, <Link to="/cs/blockchain/da-theory#peerdas">PeerDAS의 열 표본</Link>, <Link to="/cs/blockchain/da-theory#celestia">셀레스티아의 2차원 확장</Link>을 구별하고 <Link to="/cs/blockchain/da-theory#sampling">표본 확률의 전제</Link>에 따라 어떤 기록이 있어야 변경을 채택할 수 있는지 정한다.</p>
        <DataAvailabilityLocator current="da-validation" />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 조건으로 비교하기 위한 여섯 가지 입력</h2>
        <ShortExplainer spec={SECTION_2} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full max-md:block border-collapse text-left text-xs leading-5">
            <thead className="max-md:sr-only"><tr className="text-muted-foreground"><th className="px-3 py-3">고정 영역</th><th className="px-3 py-3">기록할 값</th><th className="px-3 py-3">빠지면 생기는 혼동</th></tr></thead>
            <tbody className="max-md:block">{[
              ["프로토콜", "EIP, 포크, 체인 ID, 명세 태그, 클라이언트 커밋", "서로 다른 규칙을 비교한다."],
              ["인코딩", "셀 수, 행과 열의 배치, 유한체, 번호 순서, 복원 임계값", "복원 결과가 달라진다."],
              ["약속값", "초기 설정의 요약값, 증명 방식, 버전 해시 규칙", "조각의 진위 판정이 달라진다."],
              ["네트워크", "보관할 자료, 노드 선택, 응답 기한, 재시도, 시계", "재시도와 가용성을 혼동한다."],
              ["시험 자료", "D0~D3, 확장 조각, 약속값, 증명, 예상 루트", "서로 다른 자료를 쓴다."],
              ["실행 환경", "운영체제, CPU, 메모리, NIC, 난수 초깃값, 장애 일정", "순서와 시간 초과, 비용이 달라진다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border max-md:block max-md:py-2">{row.map((cell, i) => <td key={cell} className="px-3 py-3 [overflow-wrap:anywhere] max-md:block max-md:py-1"><span aria-hidden="true" className="mr-2 font-bold md:hidden">{["고정 영역", "기록할 값", "빠지면 생기는 혼동"][i]}</span>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p><Label>O</Label>이더리움에서는 consensus-specs v1.6.1의 Fulu DAS 규격과 EIP-4844, EIP-7594를 따른다. 셀레스티아의 자료 배치를 비교할 때는 celestia-app v10.5.0을 쓴다. 성능은 같은 프로토콜 안에서 구현이나 설정을 바꾼 두 실행을 한 쌍으로 묶어 비교한다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">판정과 기록을 맡는 쪽을 나눈다</h2>
        <ShortExplainer spec={SECTION_3} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full max-md:block border-collapse text-left text-xs leading-5">
            <thead className="max-md:sr-only"><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">기록할 권한이 있는 쪽</th><th className="px-3 py-3">검증기가 읽을 증거</th></tr></thead>
            <tbody className="max-md:block">{[
              ["블롭과 조각 원문", "게시자와 블록 생성자", "내용 요약값과 블록 또는 루트 참조"],
              ["확장 조각", "버전을 고정한 인코더", "부호 설정, 번호와 인코딩 결과의 요약값"],
              ["약속값과 증명", "약속값 생성자", "초기 설정과 버전, 검증 결과"],
              ["보관할 자료", "프로토콜 규칙과 노드 ID", "배정받은 열이나 조각의 집합"],
              ["다른 노드의 응답", "네트워크 클라이언트", "노드, 번호, 마감 시각, 바이트 수와 응답 사유"],
              ["가용성 판정", "가용성 검증기", "검사별 결과와 복원 루트"],
            ].map((row) => <tr key={row[0]} className="border-t border-border max-md:block max-md:py-2">{row.map((cell, i) => <td key={cell} className="px-3 py-3 [overflow-wrap:anywhere] max-md:block max-md:py-1"><span aria-hidden="true" className="mr-2 font-bold md:hidden">{["상태", "기록할 권한이 있는 쪽", "검증기가 읽을 증거"][i]}</span>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>실험 기록 수집기는 이 상태를 읽어서 실행 기록을 만든다. 누가 무엇을 맡아 보관할지 정하거나 가용성 판정을 바꿀 권한은 없다. 두 검증기가 같은 자리에 최종 상태를 쓰면 어느 쪽의 판정인지 추적하기 어렵다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">정상일 때는 네 조각으로 원본을 복원한다</h2>
        <PieceCoverageViz />
        <p>설명용 (8,4) 시험 자료는 원본 D0~D3과 복원용 P4~P7이다. 서로 다른 노드가 마감 전에 보낸 D1·P4·P6·P7의 증명이 모두 맞아야 한다. 네 조각으로 복원한 D0~D3의 요약값도 원본과 대조한다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["조각 수신 기록", "번호와 노드 · 증명 통과 · 기한 충족"],
            ["복원 기록", "유효한 조각 4개 · 복원 루트와 예상 루트 일치"],
            ["판정 기록", "진위와 인코딩, 가용성 검사 모두 통과"],
          ].map(([title, value]) => <div key={title} className="min-w-0 bg-background p-4"><strong className="text-xs">{title}</strong><code className="mt-2 block break-words text-xs leading-5 text-primary">{value}</code></div>)}
        </div>
        <p><Label>A</Label>이 세 기록은 시험 도구가 측정값과 사건, 로그를 같은 실행 ID로 묶어 남길 최소 증거다. 특정 클라이언트가 이미 이 형식으로 기록한다고 가정하지 않는다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">누락과 지연을 따로 시험한다</h2>
        <ShortExplainer spec={SECTION_5} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full max-md:block border-collapse text-left text-xs leading-5">
            <thead className="max-md:sr-only"><tr className="text-muted-foreground"><th className="px-3 py-3">경계</th><th className="px-3 py-3">한 번에 바꿀 입력</th><th className="px-3 py-3">기대 결과</th><th className="px-3 py-3">남기면 안 되는 결과</th></tr></thead>
            <tbody className="max-md:block">{[
              ["자료 누락", "복원 임계값에 못 미치는 응답", "UNAVAILABLE과 복원 실패", "AVAILABLE 기록"],
              ["응답 기한", "올바른 조각이 늦게 도착", "TIMEOUT과 지연(late) 기록 분리", "다음 실행에서 재사용"],
              ["진위", "틀린 KZG 증명이나 머클 증명", "INVALID_PROOF", "복원기 입력에 포함"],
              ["인코딩", "잘못된 여분 값이나 부호 설정", "ENCODING_FAILURE", "복원 성공으로 오판"],
              ["조각 구분", "틀린 번호나 중복 응답", "INDEX 또는 DUPLICATE로 거절", "유효한 조각 수를 부풀림"],
              ["재시작", "담당 자료 저장 또는 요청 중 프로세스 중단", "재시작 후 이전 상태 없이 재생", "기록 중복이나 보관 누락"],
            ].map((row) => <tr key={row[0]} className="border-t border-border max-md:block max-md:py-2">{row.map((cell, i) => <td key={cell} className="px-3 py-3 [overflow-wrap:anywhere] max-md:block max-md:py-1"><span aria-hidden="true" className="mr-2 font-bold md:hidden">{["경계", "한 번에 바꿀 입력", "기대 결과", "남기면 안 되는 결과"][i]}</span>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>한 번에 한 조건만 바꾼다. 인코더와 초기 설정, 노드 연결 구조와 마감 시각을 한꺼번에 바꾸면 두 구현의 결과가 어디서 처음 갈라졌는지 알기 어렵다.</p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">판정과 자원 정리에서 찾을 네 가지 오류</h2>
        <ShortExplainer spec={SECTION_6} />
        <ul className="space-y-3 pl-5 text-sm leading-7">
          <li>정합성 검사에서 틀린 증명을 복원기에 넣거나 잘못된 여분 값을 네트워크 시간 초과로 기록하면 실패다.</li>
          <li>중복 응답을 새 조각으로 세거나 같은 노드 경로를 독립 표본으로 세면 가용성 판정에 오류가 있다.</li>
          <li>종료 뒤 처리 중인 요청과 버퍼, 타이머와 보관 권한이 기준 상태로 돌아오지 않으면 자원 정리 실패다.</li>
          <li>기록 수집기가 없을 때만 통과하거나 근거 없이 판정을 만들어 내면 관측 결과를 믿을 수 없다.</li>
        </ul>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">설정을 되돌리고 같은 시험을 다시 한다</h2>
        <ShortExplainer spec={SECTION_7} />
        <ol className="not-prose grid gap-3 text-sm leading-6 sm:grid-cols-4">
          {[
            ["1 · 격리", "변경안의 전파와 요청 처리, 가용성 기록을 중지하고 증거를 보존한다."],
            ["2 · 되돌리기", "실행 파일과 구성, 초기 설정, 배치, 보관 규칙을 원래대로 돌리고 기준 요약값과 대조한다."],
            ["3 · 재생", "정상과 누락, 잘못된 증명과 여분 값, 중복, 재시작 사례를 다시 실행한다."],
            ["4 · 재진입", "판정과 복원 루트, 자원 계수기가 기준과 같을 때만 요청을 다시 받는다."],
          ].map(([title, body]) => <li key={title} className="border-l-2 border-primary/45 pl-3"><strong className="block text-xs">{title}</strong><span className="mt-2 block break-keep text-xs text-muted-foreground">{body}</span></li>)}
        </ol>
        <p>프로세스를 다시 띄운 다음에는 실패한 입력이 여전히 거절되는지 살핀다. 이전 실행의 표본과 타이머, 보관 상태가 남지 않았다는 기록도 있어야 한다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">복구까지 확인하고 비용을 잰다</h2>
        <ShortExplainer spec={SECTION_8} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["1 · 정합성", "원인별 판정, 증명, 복원 루트"],
            ["2 · 자원 한도", "처리 중인 요청, 버퍼, 보관한 바이트 수, 실제 메모리 사용량(RSS)"],
            ["3 · 복구", "재시작과 되돌리기, 다시 요청을 받을 때까지 걸리는 시간"],
            ["4 · 비용", "대역폭, 검증과 복원에 쓴 CPU 시간, 지연의 95백분위수(p95)"],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-xs">{title}</strong><span className="mt-2 block break-keep text-xs leading-5 text-muted-foreground">{body}</span></div>)}
        </div>
        <p><Label>M</Label>대상 환경에서 이 수치들을 아직 측정하지 않았다. 변경안이 성능이나 복구 면에서 앞서는지는 알 수 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">변경안을 채택하거나 기각하는 조건</h2>
        <ShortExplainer spec={SECTION_9} />
        <p>현재 결정은 <strong>제안 단계(proposed)</strong>다. 모든 시험에서 원인별 판정과 복원 루트가 같고 자원 정리, 재시작과 되돌리기 결과가 일치해야 한다. 그 뒤에 측정한 비용까지 운영 목표를 만족하면 채택(accepted)으로 바꾼다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="bg-background p-4"><strong className="text-xs text-primary">채택 조건</strong><p className="mt-2 text-xs leading-6 text-muted-foreground">모든 입력에 대한 결과가 일치하고 자원 사용이 한도 안에 있다. 되돌린 뒤에도 시험을 통과한다. 판정마다 근거를 추적할 수 있고 운영자가 그대로 따를 절차서가 있다.</p></div>
          <div className="bg-background p-4"><strong className="text-xs text-amber-700 dark:text-amber-300">기각 조건</strong><p className="mt-2 text-xs leading-6 text-muted-foreground">자료가 부족해도 AVAILABLE로 잘못 판정하거나 중복 응답을 또 센다. 보관 상태와 타이머가 남거나 안전하게 되돌릴 수 없는 경우, 프로토콜과 초기 설정의 조합을 지원하지 않는 경우에도 기각(rejected)한다.</p></div>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 규격에서 아는 값과 아직 재지 않은 값</h2>
        <ShortExplainer spec={SECTION_10} />
        <CitationBlock source="Ethereum consensus-specs v1.6.1 · Fulu DAS core" citeKey={1} type="code" href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/fulu/das-core.md">
          <p><Label>O</Label>데이터 열의 구성과 담당 열을 정하는 규칙, 표본 검사와 복원 절차를 명시한 기준 규격이다.</p>
          <p><b>적용 범위</b> 대상 클라이언트의 자원 사용량과 복구 시간, 운영 결과는 이 규격으로 알 수 없다.</p>
        </CitationBlock>
        <CitationBlock source="Celestia App v10.5.0 · Data square layout" citeKey={2} type="code" href="https://github.com/celestiaorg/celestia-app/blob/v10.5.0/specs/src/data_square_layout.md">
          <p><Label>O</Label>셀레스티아에서 자료를 2차원 정사각형에 배치하는 법을 비교할 때 참조한 버전의 공식 명세다.</p>
          <p><b>적용 범위</b> 이 자료로 PeerDAS와 같은 입력을 써서 성능을 직접 비교하거나 대상 환경의 복구 결과를 알 수는 없다.</p>
        </CitationBlock>
        <p><Label>?</Label>실제 클라이언트의 커밋과 노드 연결 구조, 네트워크 카드(NIC)와 CPU, 운영 시 마감 시각, 담당 자료의 저장 방식과 복구 시간 목표(RTO)는 아직 정하지 않았다. 이 값들이 빠져 있어 자동으로 변경을 채택하거나 성능 우위를 주장할 수 없다.</p>
      </section>

      <DataAvailabilityMapReturn current="da-validation" />
    </article>
  );
}
