import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import HeliosContractViz from "../helios-contract-viz";
import { codeRefsReal } from "./codeRefsReal";
import CheckpointFileCrashViz from "./viz/CheckpointFileCrashViz";
import FallbackPluralityViz from "./viz/FallbackPluralityViz";

interface Props {
  title: string;
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function Persistence({ title, onCodeRef }: Props) {
  return (
    <section id="persistence" className="mb-16 scroll-mt-20">
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      <CheckpointFileCrashViz />
      <p className="mb-6 max-w-3xl break-keep text-base leading-7 text-muted-foreground">같은 32바이트 루트라도 어디서 받았는지, 얼마나 오래됐는지, 파일에 온전히 남았는지는 서로 다른 질문이다.</p>

      <HeliosContractViz mode="checkpoint-storage" />

      <ExplainedFormula
        question="0.12.0은 체크포인트의 나이를 어떤 값과 비교할까?"
        idea="최초 시각을 기준으로 현재 슬롯과 초기 헤더 슬롯의 시각을 초로 바꾼 뒤 차이를 구한다. 나이를 판정하는 값이며 출처를 신뢰할 근거와는 별개다."
        formula={String.raw`a=(g+12s_{now})-(g+12s_{checkpoint}),\qquad old=(a\ge A_{max})`}
            mobileFormula={String.raw`\begin{aligned}a&=(g+12s_{now})\\&\quad-(g+12s_{checkpoint})\\old&=(a\ge A_{max})\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}a&=\underbrace{(g+12s_{now})}_{\text{현재 슬롯 시각}}\\&\quad-\underbrace{(g+12s_{checkpoint})}_{\text{기준 슬롯 시각}}\\old&=\underbrace{(a\ge A_{max})}_{\text{허용 나이 이상}}\end{aligned}`}
        operations={[
          { expression: String.raw`g+12s_{now}`, annotation: ["네트워크의 최초 시각에", "현재 슬롯 번호×12초를 더한다"] },
          { expression: String.raw`g+12s_{checkpoint}`, annotation: ["같은 네트워크를 기준으로", "초기 헤더 슬롯의 시각을 구한다"] },
          { expression: String.raw`a\ge A_{max}`, annotation: ["0.12.0에서 strict=true이면 오류다", "strict=false이면 경고 뒤 동기화를 계속한다", "출처의 권한은 별도 문제다"] },
        ]}
        terms={[
          { symbol: "g", name: "최초 시각", description: "선택한 네트워크가 시작한 시각을 유닉스 시간으로 나타낸다." },
          { symbol: "s_{now}", name: "현재 슬롯", description: "현재 시각과 최초 시각으로 계산한다." },
          { symbol: "s_{checkpoint}", name: "체크포인트 슬롯", description: "초기 헤더에 들어 있는 비콘 슬롯이다." },
          { symbol: "A_{max}", name: "최대 나이", description: "설정 항목 max_checkpoint_age가 정하는 초 단위 값이다." },
        ]}
        assumptions={[
          "헬리오스 0.12.0의 12초 슬롯 계산과 선택한 네트워크의 최초 시각을 쓴다.",
          "시계와 네트워크 설정, 헤더 슬롯은 같은 실행을 기준으로 한다. 식은 현재 슬롯이 기준 슬롯 이상인 경우다. 구현은 차이가 음수면 0으로 둔다.",
          "나이 검사를 통과해도 체크포인트의 출처가 신뢰할 만한지는 따로 확인한다.",
        ]}
        interpretation="나이가 허용값과 같아도 오래된 것으로 본다. 기본 설정인 strict_checkpoint_age=false에서는 오래됐다는 이유만으로 동기화가 중단되지는 않는다. 운영에서 오래된 기준을 거절하려면 엄격한 정책을 명시하고 대체 출처에 대한 동작까지 시험해야 한다."
      />

      <div className="not-prose -mt-2 mb-8">
        <CodeViewButton
          label="체크포인트의 나이와 엄격한 검사 조건"
          onClick={() => onCodeRef("helios-checkpoint-age", codeRefsReal["helios-checkpoint-age"])}
        />
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>어느 체크포인트로 시작할까?</h3>
        <p><strong>[O]</strong> ConsensusClient는 <code>config.checkpoint</code>를 먼저 본다. 직접 지정한 값이 없으면 FileDB에서 읽는다. 정확히 32바이트를 읽지 못하면 네트워크 기본 체크포인트를 돌려준다.{" "}
          <CodeViewButton
            label="처음 쓸 체크포인트 선택"
            onClick={() => onCodeRef("helios-checkpoint-select", codeRefsReal["helios-checkpoint-select"])}
          /></p>
        <p>FileDB는 체크포인트 파일을 <code>truncate</code>로 길이 0으로 줄인 뒤 32바이트를 바로 쓴다. 임시 파일이나 파일 동기화(fsync), 원자적 이름 변경과 디렉터리 동기화는 이 코드에 없다.{" "}
          <CodeViewButton
            label="FileDB 저장과 읽기"
            onClick={() => onCodeRef("helios-filedb", codeRefsReal["helios-filedb"])}
          /></p>
        <p>쓰는 도중에 중단돼 12바이트만 남았다고 하자. 다음에 시작할 때 별도 오류 없이 기본 체크포인트를 선택할 수 있다. 중단 전 값을 그대로 복구한다는 보장은 없다.</p>
      </div>
      <FallbackPluralityViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>대체 출처는 언제 사용할까?</h3>
        <p>첫 동기화에 실패하면 <code className="whitespace-normal [overflow-wrap:anywhere]">load_external_fallback=true</code>일 때 외부 목록을 먼저 쓴다. 그렇지 않고 단일 <code>fallback</code> URL이 있다면 그 주소가 대체 출처다.</p><p>외부 목록에서는 상태가 정상(health=true)인 서비스에만 묻고, 가장 최근 에포크에서 가장 자주 나온 루트를 고른다.{" "}
          <CodeViewButton
            label="대체 출처에서 가장 많이 나온 값 고르기"
            onClick={() => onCodeRef("helios-checkpoint-fallback", codeRefsReal["helios-checkpoint-fallback"])}
          /></p>
        <p>공식 문서와 코드 주석은 외부 서비스가 체크포인트를 조작할 수 있으므로 그대로 신뢰할 수 없다고 경고한다. 응답이 많다는 것은 가용성에 관한 단서일 뿐 합의 규칙이 보장한 신뢰 근거가 되지 않는다.</p>
      </div>

      <div className="not-prose my-8 grid gap-px bg-border p-px sm:grid-cols-2" aria-label="Helios checkpoint 실패 정책 비교">
        <div className="bg-background px-4 py-4">
          <p className="font-mono text-xs font-black text-primary">[O] 현재 구현</p>
          <p className="mt-2 text-sm font-bold">엄격한 나이 검사 끔</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">오래된 체크포인트에는 경고를 남긴다. 다른 이유로 동기화가 실패하면 설정에 따라 대체 출처를 쓸 수 있다.</p>
        </div>
        <div className="bg-background px-4 py-4">
          <p className="font-mono text-xs font-black text-primary">[A] 운영 제안</p>
          <p className="mt-2 text-sm font-bold">엄격한 검사 켬 · 자동 외부 조회 끔</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">승인한 출처를 명시한다. 허용 나이에 이르거나 출처가 충돌하면 새 배포본에 요청을 보내지 않는다.</p>
        </div>
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>같은 장애를 재현하고 이전 버전으로 돌아간다</h3>
        <p><strong>[A]</strong> 기준 버전과 후보에 같은 입력을 같은 순서로 준다. 정상 32바이트 파일과 31·33바이트 파일, 길이를 줄일 때 중단된 경우와 권한 오류를 비교한다. 다른 네트워크의 루트와 오래된 체크포인트, 대체 출처가 응답하지 않거나 서로 다른 값을 보낸 경우도 살핀다.</p>
        <p>채택과 거절 사유, 선택한 체크포인트 출처, 적용 후 저장 상태와 서비스 준비 판정이 같아야 성능을 비교할 수 있다.</p>
        <p><strong>[M] 미측정</strong> 대상 환경에서 시작 시간의 p50과 p95, 대체 출처 요청 수와 파일 복구 시간은 아직 재지 않았다. 결과가 나오기 전에는 0.12.0과 보완한 후보 중 어느 쪽이 빠르거나 안전한지 결론 내릴 수 없다. 복구용으로 이전 실행 파일과 비밀값을 가린 설정의 요약 해시, 체크포인트 백업과 실패 기록을 남긴다.</p>
      </div>
    </section>
  );
}
