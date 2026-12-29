import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import Gf7RecoveryViz from "./viz/Gf7RecoveryViz";
import RSCodingViz from "./viz/RSCodingViz";

export default function ReedSolomon() {
  return (
    <section id="reed-solomon" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        리드·솔로몬 부호로 빈칸을 채운다
      </h2>
      <RSCodingViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          여섯 조각이 원본 전체에 대한 정보를 어떻게 담는지 작은 예로 살펴본다.
          이번에는 원본 값이 두 개뿐이다. 2와 3을 계수로 쓰면 1차 다항식{" "}
          <code>p(x)=2+3x</code>를 얻는다. 유한체 GF(7)에서는 7로 나눈 나머지로
          계산하므로 x=0,1,2,3에서 값은 차례로 y=2,5,1,4다.
        </p>
        <p>
          저장한 조각에는 위치와 값이 함께 있다. 그중 (1,5)와 (3,4)처럼 위치가
          다른 두 점만 남아도 원래 직선을 하나로 정할 수 있다. 두 점에서
          원래 식을 되찾는 과정을 보간이라고 한다.
        </p>
      </div>
      <Gf7RecoveryViz />

      <ExplainedFormula
        question="서로 다른 k곳에서 읽은 값으로 어떻게 차수 k-1 이하인 다항식을 하나로 정할까?"
        idea="각 점마다 그 점에서만 1이고 다른 관측점에서는 0인 라그랑주 기저 다항식을 만든다. 각각에 관측값을 곱해 더하면 모든 점을 지나는 식을 얻는다. 같은 k개 점을 지나는 두 식을 빼면 차수가 k-1 이하인데 근이 k개이므로 그 차이는 0이다."
        formula={String.raw`\begin{aligned}
p(x)&=\sum_{i=0}^{k-1}y_iL_i(x)\\[4pt]
L_i(x)&=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}
\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}
p(x)&=\sum_{i=0}^{k-1}\underbrace{y_i}_{\text{값}}\underbrace{L_i(x)}_{\text{기저}}\\[5pt]
L_i(x)&=\prod_{j\ne i}\frac{\underbrace{x-x_j}_{\text{다른 점 0}}}{\underbrace{x_i-x_j}_{\text{자기 점 1}}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
p(x)&=\sum_{i=0}^{k-1}\underbrace{y_i}_{\text{받은 평가값}}\,\underbrace{L_i(x)}_{\text{자기 점에서만 1}}\\[4pt]
L_i(x)&=\prod_{j\ne i}\frac{\underbrace{x-x_j}_{\text{다른 점에서 0}}}{\underbrace{x_i-x_j}_{\text{자기 점에서 1로 보정}}}
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\sum_{i=0}^{k-1}y_iL_i(x)`,
            annotation: [
              "평가값 k개를 각각 기저에 곱해 더함",
              "GF(7)의 (1,5),(3,4)면 항은 k=2개",
              "두 항의 합이 p(x)=2+3x를 복원",
            ],
          },
          {
            expression: String.raw`\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}`,
            annotation: [
              "분자는 다른 관측점에서 0을 만들고",
              "분모는 x=x_i에서 값을 1로 맞춤",
              "(3,4)의 기저는 (x−1)/(3−1)",
            ],
          },
        ]}
        terms={[
          {
            symbol: "x_i",
            name: "평가점",
            description: "조각의 위치를 나타내는 서로 다른 유한체 원소다.",
          },
          {
            symbol: "y_i",
            name: "평가값",
            description: "그 위치에서 받은 조각의 값이다.",
          },
          {
            symbol: "L_i(x)",
            name: "라그랑주 기저 다항식",
            description:
              "x_i에서는 1, 다른 관측점에서는 0이 되는 다항식이다.",
          },
          {
            symbol: "p(x)",
            name: "복원한 다항식",
            description: "원본을 나타내며 차수는 k-1 이하다.",
          },
        ]}
        assumptions={[
          "x_i가 서로 다르므로 i와 j가 다르면 x_i-x_j는 0이 아니고 역원이 있다.",
          "모든 위치와 평가값에 같은 유한체와 생성 규칙을 썼다.",
          "어디가 비었는지 알고 있다. 오류 위치를 모르면 그 위치를 찾는 복호 과정이 더 필요하다.",
        ]}
        interpretation="GF(7)의 (1,5),(3,4)에서 기울기는 (4-5)/(3-1)=6×2^{-1}=6×4=3이고 절편은 2이므로 p(x)=2+3x를 되찾는다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>어디에 오류가 있는지에 따라 달라지는 복원 조건</h3>
        <p>
          (n,k) 리드·솔로몬 부호의 최소 거리는 <code>d=n-k+1</code>이다.
          위치를 아는 빈칸이 s개이고 위치를 모르는 오류가 e개라면{" "}
          <code>2e+s&lt;d</code>, 즉 <code>2e+s≤n-k</code>일 때 원본을
          하나로 정해 복원할 수 있다.
        </p>
        <p>
          (10,6)에서는 오른쪽 값이 4다. 빈칸은 하나에 1씩 세므로 네 칸까지
          복원할 수 있다. 어디에 있는지 모르는 오류는 하나에 2씩 세므로
          두 개면 한계에 닿는다. 복호기가 검사합이나 커밋먼트로 손상 위치부터
          확인하는 이유다.
        </p>
        <p>
          앞의 작은 예에서는 원본 값을 다항식의 계수로 썼다. 이때 계산한 값의
          앞 k개가 그대로 원본인 것은 아니다. 원본 조각을 그대로 포함하도록
          배치하려면 그에 맞춰 생성 행렬과 부호화 규칙을 정해야 한다.
          유한체 크기와 조각에 값을 담는 방식도 구현마다 다르다. 예를 들어
          GF(2^8)을 모든 리드·솔로몬 구현이나 이더리움 블롭에 일괄 적용할 수는 없다.
        </p>
      </div>

      <div id="paper-rfc5510-reed-solomon" className="scroll-mt-24">
        <CitationBlock
          source="RFC 5510 · Reed-Solomon Forward Error Correction Schemes"
          href="https://www.rfc-editor.org/rfc/rfc5510.html"
          citeKey={1}
        >
          RFC 5510은 전송 중 패킷이 빠져도 송신 측과 수신 측이 같은 규칙으로
          복원하도록 GF(2^m)에서 원본 조각을 포함하는 리드·솔로몬 전방 오류
          정정(FEC) 방식을 규정한다. 유한체와 블록, 조각 설정을 맞춘 뒤
          부호율과 조각 식별자, MDS 복원 조건을 어떻게 해석할지 설명한다.
          이 규격은 패킷 전송을 다룬다. 다른 구현의 유한체와 성능,
          블록체인에서 쓰는 방식은 별도로 확인해야 한다.
        </CitationBlock>
      </div>
    </section>
  );
}
