import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import BottleneckAttentionBridgeViz from "./viz/BottleneckAttentionBridgeViz";
import AttentionScoreGridViz from "./viz/AttentionScoreGridViz";

export default function Limitations() {
  return (
    <section id="limitations" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">어텐션으로 원문의 필요한 부분을 다시 읽는다</h2>
      <BottleneckAttentionBridgeViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          “Thank you”보다 훨씬 긴 문장에서 번역을 쓰다가 원문 첫머리를 다시 확인하고 싶다면 어떻게 할까?
          인코더의 마지막 상태만 받은 디코더는 원문의 그 위치를 다시 읽을 수 없다.
          번역 내내 처음에 받은 요약에 의존해야 한다. 이 제약이 고정된 크기의 요약에서 생기는 정보 병목이다.
        </p>
        <p>
          어텐션(attention)은 인코더가 각 위치에서 만든 상태를 모두 보관한다.
          디코더는 토큰을 고를 때마다 각 위치가 지금 필요한 내용과 얼마나 잘 맞는지 점수를 매긴다.
          이 점수로 각 위치에서 얼마씩 읽어 올지 정한다. 인코더는 읽고 디코더는 쓰는 역할을 그대로 맡는다.
        </p>
        <p>
          두 위치의 상태가 (2,0), (0,4)이고 가중치가 0.25, 0.75라고 하자(가정).
          가중치의 합은 1이다. 첫 좌표는 2의 0.25배, 둘째 좌표는 4의 0.75배가 되어 (0.5,3)을 얻는다.
          이렇게 얻은 벡터가 이번 토큰을 고를 때 쓰는 문맥 벡터다.
        </p>
      </div>

      <ExplainedFormula
        question="번역문을 한 토큰씩 쓸 때 원문의 어느 위치를 얼마나 읽을까?"
        idea={<>디코더의 직전 상태와 원문 각 위치의 상태를 비교한다. 원문 쪽 점수들을 소프트맥스로 가중치로 바꾼 뒤 각 위치의 상태에 곱해 더한다.</>}
        formula={String.raw`\begin{aligned}e_{tj}&=\operatorname{score}(s_{t-1},h_j)\\\alpha_{tj}&=\frac{e^{e_{tj}}}{\sum_{r=1}^{S}e^{e_{tr}}}\\c_t&=\sum_{j=1}^{S}\alpha_{tj}h_j\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}e_{tj}=\operatorname{score}(s_{t-1},h_j)\\[3pt]\alpha_{tj}=\frac{e^{e_{tj}}}{\sum_{r=1}^{S}e^{e_{tr}}}\\[4pt]c_t=\sum_{j=1}^{S}\alpha_{tj}h_j\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}e_{tj}&=\underbrace{\operatorname{score}(s_{t-1},h_j)}_{\text{두 상태를 비교한 점수}}\\\alpha_{tj}&=\underbrace{\frac{e^{e_{tj}}}{\sum_{r=1}^{S}e^{e_{tr}}}}_{\text{원문 위치별 가중치}}\\c_t&=\underbrace{\sum_{j=1}^{S}\alpha_{tj}h_j}_{\text{가중합으로 구한 문맥}}\end{aligned}`}
        operations={[
          { expression: String.raw`\operatorname{score}(s_{t-1},h_j)`, annotation: "디코더의 직전 상태와 원문의 j번째 상태를 비교한다. 원문 길이 S=40, 출력 길이 T=10이면 점수를 10×40=400개 구한다." },
          { expression: String.raw`\frac{e^{e_{tj}}}{\sum_{r=1}^{S}e^{e_{tr}}}`, annotation: "패딩을 가린 다음 같은 시점의 점수에 소프트맥스를 적용한다. 원문 위치별 가중치를 모두 더하면 1이다." },
          { expression: String.raw`\sum_{j=1}^{S}\alpha_{tj}h_j`, annotation: "40개 상태에 각 가중치를 곱해 더한다. 디코더는 토큰을 쓸 때마다 다른 문맥을 얻을 수 있다." },
        ]}
        terms={[
          { symbol: "e_{tj}", name: "두 상태를 비교한 점수", description: "출력 시점 t와 원문 위치 j가 얼마나 잘 맞는지 나타낸다. 정규화하기 전의 값이다." },
          { symbol: "\\alpha_{tj}", name: "어텐션 가중치", description: "이번 출력에 원문의 j번째 상태를 얼마만큼 반영할지 정한다." },
          { symbol: "h_j", name: "인코더 상태", description: "원문에서 j번째 위치에 해당하는 문맥 정보가 담겨 있다." },
          { symbol: "c_t", name: "문맥 벡터", description: "디코더가 이번에 상태를 갱신할 때 참고하는 원문 상태의 가중합이다." },
        ]}
        assumptions={[
          "초기의 덧셈형 어텐션을 헤드 하나로 표시한 식이다.",
          "패딩은 소프트맥스를 적용하기 전에 가린다. 한 행의 모든 위치가 가려지지 않도록 해야 한다.",
        ]}
        interpretation="가중치는 번역문이 원문의 어느 부분과 대응하는지 살피는 단서다. 예측의 원인을 전부 설명하지는 못한다. 가중치를 곱한 값 자체와 디코더의 계산, 잔차 연결이 있는 모델에서는 그 경로도 결과에 영향을 준다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>원문을 다시 읽는 데 드는 비용</h3>
        <p>
          순환형 인코더와 디코더는 이전 상태가 있어야 다음 상태를 구하므로 여러 시점을 한꺼번에 계산하기 어렵다.
          어텐션을 더하면 번역 토큰을 하나 고를 때마다 원문의 모든 위치를 다시 조회한다.
          원문이 길어질수록 저장할 상태와 계산량도 늘어난다.
        </p>
      </div>
      <AttentionScoreGridViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          원문의 길이가 S=40이고 번역문의 길이가 T=10이라면 점수는 10×40=400개가 필요하다.
          인코더 상태 40개도 메모리에 보관해야 한다.
          마지막 상태 하나만 넘기면 직접 조회하는 비용을 줄일 수 있지만 필요한 위치로 돌아갈 길도 사라진다.
        </p>
        <p>
          긴 문장에서 번역이 나빠진다면 원인이 무엇일까? 상태 벡터의 크기만 늘린 모델과 원문을 다시 읽게 한 모델을 비교해 보자.
          두 모델에는 같은 하드웨어와 응답 시간 제한을 적용한다. 문장 길이별로 번역 품질과 실제 지연 시간, 메모리 사용량을 기록한다.
          원문과 번역문의 각 부분이 어떻게 대응하는지도 살펴본다.
        </p>
        <p>
          트랜스포머는 순환 계산을 없애 한 층 안에서 입력으로 주어진 토큰들을 병렬로 처리한다.
          대신 셀프 어텐션의 점수 행렬을 계산하는 비용이 든다.
          긴 원문을 잘 처리한다는 이유만으로 실제 서비스를 운영할 때 드는 비용을 판단하기는 어렵다.
        </p>
        <p>덧셈형 어텐션, 내적 어텐션, 셀프 어텐션의 계산과 히트맵을 읽는 방법은 <Link to="/cs/ai/attention-theory">어텐션 이론</Link>에서 다룬다.</p>
      </div>
      <div id="paper-bahdanau-bridge" className="not-prose my-8 border-l border-primary/50 pl-4 scroll-mt-24">
        <p className="text-xs font-bold text-primary">논문 읽기 · 번역을 쓰면서 원문 다시 읽기</p>
        <p className="mt-2 text-sm font-semibold">Neural Machine Translation by Jointly Learning to Align and Translate</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          저자들은 긴 원문의 정보를 고정된 크기의 벡터 하나로 전달할 때 생기는 병목을 다뤘다.
          번역을 학습하면서 원문과 번역문의 대응 관계도 함께 학습했다.
          한 위치만 고정해 쓰지 않고 출력할 때마다 인코더 상태들의 가중합을 쓰는 방식을 소프트 정렬이라고 한다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 결과는 논문의 번역 실험에 한정된다. 어텐션의 모든 변형에 적용하거나 가중치가 곧 예측의 원인을 보여 준다고 해석할 근거는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline" href="https://arxiv.org/abs/1409.0473" target="_blank" rel="noreferrer">원 논문과 모델 식 보기</a>
      </div>
    </section>
  );
}
