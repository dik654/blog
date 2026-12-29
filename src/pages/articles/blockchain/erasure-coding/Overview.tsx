import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { Link } from "react-router-dom";
import ErasureObjectTraceViz from "./viz/ErasureObjectTraceViz";
import RateOverheadViz from "./viz/RateOverheadViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        열 조각 중 여섯 조각으로 600 MiB 파일을 복원한다
      </h2>
      <ErasureObjectTraceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          0번부터 9번까지 열 조각을 요청했는데 2·4·7·9번이 오지 않았다.
          도착한 여섯 조각은 각각 100 MiB다. 이 여섯 조각만으로 원래 파일을
          읽을 수 있을까? 답은 파일을 저장할 때 무엇을 해 두었는지에 달려 있다.
        </p>
        <p>
          600 MiB 파일을 세 저장소에 한 벌씩 복사하면 한 곳만 남아도 읽을 수 있다.
          다만 저장 공간이 원본의 3배나 든다. 이레이저 코딩은 파일을{" "}
          <em>k</em>개의 원본 조각(source symbol)으로 나누고, 그 조각들로{" "}
          <em>n-k</em>개의 복구 조각(repair symbol)을 계산해 함께 저장한다.
        </p>
        <p>
          이 예에서는 원본 여섯 조각을 그대로 두고 복구 조각 네 개를 더한다.
          총 열 조각을 저장하므로 <strong>(n=10,k=6)</strong>으로 표시한다.
          원본 조각을 그대로 포함하는 배치를 체계적 부호화(systematic)라고 한다.
          한 조각이 100 MiB이므로 저장량은 총 1,000 MiB다.
        </p>
        <p>
          리드·솔로몬(Reed–Solomon)처럼 MDS(Maximum Distance Separable) 성질이 있는
          부호를 썼다면 <strong>서로 다른 위치의 정확한 조각을 아무 여섯 개나</strong>{" "}
          모아 원본을 복원할 수 있다. 응답이 없거나 검사합으로 손상 위치를 찾아
          비워 둔 자리는 소실(erasure)로 센다. 어느 자리가 틀렸는지 모르는
          오류(error)가 섞이면 복원 조건이 달라진다.
        </p>
        <p>
          조각을 계산할 때 쓰는 유한체는 정해진 수의 원소로 덧셈과 뺄셈, 곱셈,
          0이 아닌 값으로 나눗셈을 해도 결과가 그 안에 머무는 체계다. 계산법은{" "}
          <Link to="/cs/crypto/finite-field-theory">유한체 기초</Link>와{" "}
          <Link to="/cs/crypto/lagrange">라그랑주 보간</Link>에서 다룬다.
        </p>
      </div>
      <ContentBoundary article="erasure-coding" />
      <RateOverheadViz />

      <ExplainedFormula
        question="(10,6) 부호는 저장 공간을 얼마나 더 쓰고 몇 조각까지 잃어도 될까?"
        idea="부호율은 전체 저장량에서 원본이 차지하는 비율이다. 추가 저장 비율은 복구 조각의 크기를 원본 크기로 나눠 구한다."
        formula={String.raw`\begin{aligned}
R&=\frac{k}{n}\\[3pt]
O_{extra}&=\frac{n-k}{k}\\[3pt]
E_{max}&=n-k
\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}
R&=\frac{\underbrace{k}_{\text{원본}}}{\underbrace{n}_{\text{전체}}}\\[5pt]
O_{extra}&=\frac{\underbrace{n-k}_{\text{복구}}}{\underbrace{k}_{\text{원본}}}\\[5pt]
E_{max}&=\underbrace{n-k}_{\text{최대 소실 수}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}R&=\frac{\underbrace{k}_{\text{원본 조각}}}{\underbrace{n}_{\text{전체 조각}}}\\[3pt]O_{extra}&=\frac{\underbrace{n-k}_{\text{복구 조각}}}{\underbrace{k}_{\text{원본 기준}}}\\[3pt]E_{max}&=\underbrace{n-k}_{\text{잃어도 되는 최대 수}}\end{aligned}`}
        operations={[
          {
            expression: String.raw`\frac{k}{n}`,
            annotation: [
              "저장한 조각 중 원본 정보의 비율",
              "예: (10,6)이면 6/10=60%",
            ],
          },
          {
            expression: String.raw`\frac{n-k}{k}`,
            annotation: [
              "원본에 비해 더 저장한 조각의 비율",
              "분모는 원본 조각 수 k",
              "예: 4/6≈66.7% 추가",
            ],
          },
          {
            expression: String.raw`E_{max}`,
            annotation: [
              "MDS 부호는 온전한 k개로 복원",
              "예: 10개 중 4개까지 잃어도 됨",
            ],
          },
        ]}
        terms={[
          {
            symbol: "n",
            name: "전체 조각 수",
            description: "원본 조각 수와 복구 조각 수를 더한 값이다.",
          },
          {
            symbol: "k",
            name: "원본 조각 수",
            description: "원본 정보를 담는 독립적인 조각의 수다.",
          },
          {
            symbol: "R",
            name: "부호율",
            description: "전체 저장량에서 원본이 차지하는 비율이다.",
          },
          {
            symbol: "O_{extra}",
            name: "추가 저장 비율",
            description:
              "복구 조각을 저장하는 데 쓴 공간을 원본 크기로 나눈 값이다.",
          },
          {
            symbol: "E_{max}",
            name: "최대 소실 수",
            description:
              "MDS 부호를 쓰고 각 조각의 위치를 알 때 복원할 수 있는 최대 빈칸 수다.",
          },
        ]}
        assumptions={[
          "조각 n개의 크기가 같고 위치가 서로 다르다.",
          "아무 k개로 복원하려면 MDS 부호를 쓰고 유한체와 생성 행렬이 같아야 한다.",
          "손상된 조각을 정상으로 받아들인 경우에는 이 식만으로 복원 여부를 판단할 수 없다.",
        ]}
        interpretation="n=10,k=6이면 부호율은 R=0.6이고 최대 소실 수는 Emax=4다. 복구 조각 네 개는 전체 열 개의 40%다. 원본 여섯 개를 기준으로 보면 4/6≈66.7%를 더 저장한 셈이다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>복원할 때 함께 읽을 기록</h3>
        <ul>
          <li>파일 식별자와 원본 해시값, 조각 번호와 바이트 길이, 빈자리를 채우는 규칙</li>
          <li>부호 종류와 유한체, (n,k), 원본 조각의 포함 여부, 생성 행렬과 설정 버전</li>
          <li>누락과 손상, 시간 초과를 구별한 복원 결과와 복원한 파일 전체의 해시값</li>
        </ul>
        <p>
          조각 수만 세면 다른 파일의 조각이나 다른 버전으로 만든 복구 조각이
          섞여도 원인을 찾기 어렵다. 복원한 파일은 미리 적어 둔 원본 해시값과
          대조한다. 이레이저 코딩 자체에는 내용을 감추는 기능이 없으므로
          암호화와 인증, 접근 권한은 별도로 관리한다.
        </p>
      </div>
    </section>
  );
}
