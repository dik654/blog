import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_6 } from "./viz/sectionHeads.shorts";
export default function SelfCheck() {
  return (
    <section id="self-check" className="mb-16 scroll-mt-20 border-y border-border py-6">
      <h2 className="text-2xl font-bold">실행 기록 run-17을 다시 읽는다</h2>
      <ShortExplainer spec={SECTION_6} />
      <ol className="mt-5 space-y-3 text-sm leading-7">
        <li>1. 기본 8,545와 TOML 9,545, CLI 10,545 중 어느 포트가 남을까? 출처를 남길 주체는 누구일까? <span className="text-muted-foreground">(첫 절에서 확인)</span></li>
        <li>2. JSON-RPC 소켓이 열려도 바로 요청을 보내면 안 되는 이유는 무엇일까? <span className="text-muted-foreground">(소켓과 서비스 준비)</span></li>
        <li>3. strict=false일 때 오래된 체크포인트를 발견하면 어떤 검사가 이어질까? <span className="text-muted-foreground">(체크포인트 선택과 복구)</span></li>
        <li>4. 대체 출처에서 가장 많이 나온 루트를 신뢰할 기준으로 삼을 수 없는 이유는 무엇일까? <span className="text-muted-foreground">(대체 출처의 조건)</span></li>
        <li>5. 후보가 실패하면 무엇을 복원하고 다시 요청을 받을 수 있는지 어떻게 확인할까? <span className="text-muted-foreground">(배포안과 재검토 조건)</span></li>
      </ol>
    </section>
  );
}
