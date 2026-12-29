import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import WsTimelineViz from "./viz/WsTimelineViz";

export default function WeakSubjectivity({ title }: { title: string }) {
  return (
    <section id="weak-subjectivity" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <WsTimelineViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>지분 증명(PoS) 네트워크에서 오랫동안 접속을 끊었던 클라이언트는 과거에 탈퇴한 검증자가 남긴 다른 장기 이력을 프로토콜 메시지만으로 구별하기 어렵다. 그래서 외부에서 최근 확정된 체크포인트를 확인해 기준으로 삼는다. 이를 <Link to="/cs/blockchain/prysm-finality#weak-subjectivity">약한 주관성(weak subjectivity)</Link>이라고 한다.</p>
      </div>
      <ExplainedFormula
        question="체크포인트를 만든 뒤 며칠이 지났을까?"
        idea="현재 슬롯과 체크포인트 슬롯의 차이에 슬롯당 초를 곱하면 경과 시간을 초로 얻는다. 이 값을 하루의 초로 나누면 며칠이 지났는지 알 수 있다."
        formula={String.raw`age_{days}=\frac{(s_{now}-s_C)\,T_{slot}}{86{,}400}`}
            mobileFormula={String.raw`\begin{aligned}\Delta s&=s_{now}-s_C\\age_{days}&=\frac{\Delta s\,T_{slot}}{86{,}400}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\Delta s&=\underbrace{s_{now}-s_C}_{\text{지난 슬롯 수}}\\age_{days}&=\frac{\Delta s\,\underbrace{T_{slot}}_{\text{슬롯당 초}}}{\underbrace{86{,}400}_{\text{하루의 초}}}\end{aligned}`}
        operations={[
          { expression: String.raw`(s_{now}-s_C)\,T_{slot}`, annotation: ["현재와 체크포인트의 슬롯 차이에", "슬롯당 초를 곱한다", "86,400슬롯 × 12초"] },
          { expression: String.raw`86{,}400`, annotation: ["하루 86,400초로 나누면", "86,400×12/86,400 = 12일", "구현 정책에서 쓰는 시간이다"] },
        ]}
        terms={[
          { symbol: "s_{now}", name: "현재 슬롯", description: "네트워크를 시작한 시각과 로컬 시계로 구한 현재 슬롯" },
          { symbol: "s_C", name: "체크포인트 슬롯", description: "신뢰한 체크포인트가 속한 비콘 슬롯" },
          { symbol: "T_{slot}", name: "슬롯 길이", description: "해당 네트워크 설정의 슬롯당 초" },
          { symbol: "86{,}400", name: "하루의 초", description: "하루 24×60×60초로 단위를 바꾸는 값" },
          { symbol: "age_{days}", name: "경과 일수", description: "체크포인트 슬롯부터 지금까지 지난 날수" },
        ]}
        assumptions={[
          "로컬 시계와 네트워크 시작 시각, 설정이 맞고 체크포인트 슬롯은 현재를 넘지 않는다.",
          "약한 주관성 기간은 검증자 집합과 교체 규모, 명세와 설정에 따라 구한다. 이 식은 단순 경과 시간만 계산한다.",
          "헬리오스에서 2주를 엄격히 검사하는 방식은 확인한 버전의 운영 정책이다. 모든 경량 클라이언트에 공통인 규칙으로 쓸 수 없다.",
        ]}
        interpretation="슬롯이 12초인 네트워크에서 86,400슬롯이 지나면 12일이다. 14일보다 짧아도 출처가 믿을 만한지는 따로 확인한다. 14일이 지났을 때의 판단 기준도 네트워크마다 다르다."
      />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>메인넷에서 동기화 위원회는 256에포크, 곧 8,192슬롯마다 바뀐다. 이 주기가 약 27.3시간이다. 위원회 교체 주기와 약한 주관성 기간은 각각 다른 기준으로 정한다.</p>
        <p>전체 검증자나 합의 노드도 오래 접속을 끊었다면 재시작할 때 같은 문제가 생긴다. 최초 블록부터 다시 실행한다고 해도 신뢰할 입력을 고르는 과정은 남는다.</p>
      </div>
    </section>
  );
}
