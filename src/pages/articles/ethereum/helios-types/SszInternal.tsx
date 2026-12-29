import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefsReal } from "./codeRefsReal";
import MerkleFoldViz from "./viz/MerkleFoldViz";
import VerifyGatesViz from "./viz/VerifyGatesViz";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function SszInternal({ onCodeRef }: Props) {
  return (
    <>
      <section id="proof-context" className="mb-16 scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">머클 증명으로 루트를 대조하고 서명을 확인한다</h2>
        <MerkleFoldViz />
        <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
          <p>먼저 검사할 객체의 SSZ 루트(<code>tree_hash_root</code>)에서 출발한다. 옆 노드의 값을 어느 쪽에 붙일지는 트리 속 위치를 나타내는 비트가 정한다. 일반화 인덱스의 맨 앞 1을 뗀 번호를 쓴다. 일렉트라에서 다음 위원회는 87에서 23으로, 확정 기록은 169에서 41로 바뀐다. 위원회와 확정 기록의 결과는 비콘 헤더의 <code>state_root</code>에, 실행 헤더는 <code>body_root</code>에 대조한다.</p>
        </div>

        <ExplainedFormula
          question="경로에서 얻은 옆 노드의 값은 어느 쪽에 붙일까?"
          idea="객체의 SSZ 루트에서 시작한다. 위치 번호의 i번째 비트가 1이면 옆 값을 왼쪽에, 0이면 오른쪽에 붙여 SHA-256을 계산한다."
          formula={String.raw`r_0=HTR(leaf),\qquad r_{i+1}=\begin{cases}H(s_i\|r_i)&bit_i=1\\H(r_i\|s_i)&bit_i=0\end{cases},\qquad accept\iff r_d=R`}
            mobileFormula={String.raw`\begin{gathered}r_0=HTR(leaf)\\r_{i+1}=\left\{\begin{array}{l}H(s_i\|r_i)\;bit_i=1\\H(r_i\|s_i)\;bit_i=0\end{array}\right.\\accept\iff r_d=R\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}&\underbrace{r_0=HTR(leaf)}_{\text{SSZ 객체의 루트}}\\&\underbrace{r_{i+1}=H(left\|right)}_{\text{위치 비트로 순서를 정한다}}\\&\underbrace{r_d=R}_{\text{기준 루트와 비교한다}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`r_0=HTR(leaf)`,
              annotation: [
                "JSON 문자열을 그대로 해시하지 않는다",
                "포크에 맞게 읽은 러스트 객체의 SSZ 루트를 먼저 구한다",
              ],
            },
            {
              expression: String.raw`r_{i+1}=H(s_i\|r_i)\;or\;H(r_i\|s_i)`,
              annotation: [
                "해당 깊이의 위치 번호에서 비트를 읽어 좌우를 정한다",
                "해시 목록이 같아도 순서를 바꾸면 루트가 달라진다",
              ],
            },
            {
              expression: String.raw`r_d=R`,
              annotation: [
                "일렉트라에서 확정 기록은 d=7, 다음 위원회는 d=6이다",
                "길이가 맞아도 마지막 루트가 다르면 거절한다",
              ],
            },
          ]}
          terms={[
            { symbol: "HTR", name: "SSZ 루트 함수", description: "포크에 맞는 SSZ 구조로 객체를 나타내는 32바이트 값을 구한다." },
            { symbol: "s_i", name: "옆 노드의 값", description: "머클 증명 경로에 있는 i번째 32바이트 해시다." },
            { symbol: "bit_i", name: "위치 비트", description: "일반화 인덱스의 첫 1을 떼어 얻은 번호에서 현재 노드가 왼쪽인지 오른쪽인지 알려 준다." },
            { symbol: "R", name: "기준 루트", description: "위원회가 서명한 비콘 헤더의 state_root 또는 body_root다." },
          ]}
          assumptions={[
          "경로 길이와 위치 번호는 적용 중인 포크의 합의 규칙에서 함께 읽는다.",
          "해시 함수와 SSZ 트리 구조는 이더리움 합의 명세 v1.6.1을 따른다.",
        ]}
          interpretation="U1422에서 배열 길이가 맞으면 경로를 따라 루트를 다시 계산한다. 객체의 SSZ 루트와 각 층의 좌우 순서를 지켜 얻은 값이 기준 루트와 같아야 증명이 성립한다."
        />

        <div className="not-prose mt-5">
          <CodeViewButton
            label="경로 깊이와 루트 계산 코드"
            onClick={() => onCodeRef("helios-proof-fold", codeRefsReal["helios-proof-fold"])}
          />
        </div>

        <div className="prose [overflow-wrap:anywhere] prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>머클 증명이 맞아도 서명이 남는다. 서명 슬롯으로 위원회의 기간을 정하고 참여 비트가 1인 위원들의 공개 키를 모은다. 포크 버전은 서명 직전 슬롯에서 고른다. 이 버전과 최초 검증인 집합의 루트가 반영된 서명 범위(도메인)에서 집계 서명을 확인한다. 서명이 맞지 않으면 검증에 실패한다.</p>
          <p>여러 값을 묶는 방식(packing), 길이를 반영하는 규칙(mix-in-length), 일반화 인덱스는 <Link to="/cs/blockchain/prysm-ssz">SSZ 해설</Link>에서 자세히 살펴본다. 여기서는 JSON으로 읽은 객체에 그 규칙을 적용했다.</p>
        </div>
      </section>

      <section id="validation-boundary" className="mb-16 scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">검증이 끝난 뒤에도 저장 상태는 그대로다</h2>
        <VerifyGatesViz />
        <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
          <p>헬리오스가 U1422를 검증하기 전에 하는 일이 있다. 포크별 <code>Update</code>를 공통 자료형 <code>GenericUpdate</code>로 바꾼다. 다음 위원회나 확정 헤더가 선택 항목인 이유는 갱신 자료의 종류마다 제공하는 증거가 다르기 때문이다. 항목이 들어 있다면 그에 맞는 증명 경로도 필요하다.</p>
        </div>

        <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
          <p>검증 함수는 참여자가 0명인지 살핀 뒤 실행 증명, 시간 순서, 위원회 기간, 확정 기록과 다음 위원회의 증명, 참여자의 공개 키와 BLS 서명을 차례로 확인한다. 하나라도 틀리면 오류가 나지만 모두 맞아도 <code>LightClientStore</code>는 그대로다. 잠정 헤더와 확정 헤더, 위원회를 바꾸는 조건은 <Link to="/cs/blockchain/helios-update#store-transition">저장 상태 갱신 과정</Link>에서 다룬다.</p>
        </div>

        <div className="not-prose mt-5 flex flex-wrap gap-3">
          <CodeViewButton
            label="검증 순서 원문"
            onClick={() => onCodeRef("helios-update-verify", codeRefsReal["helios-update-verify"])}
          />
          <CodeViewButton
            label="GenericUpdate 변환 코드"
            onClick={() => onCodeRef("helios-fork-types", codeRefsReal["helios-fork-types"])}
          />
        </div>

        <div className="mt-8 grid gap-px bg-border p-px sm:grid-cols-3">
          <div className="bg-background p-4">
            <p className="text-xs font-bold text-muted-foreground">JSON 읽기 성공</p>
            <p className="mt-2 font-bold">항목 구조와 길이가 맞는다</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">증명과 서명은 아직 확인하지 않았다</p>
          </div>
          <div className="bg-background p-4">
            <p className="text-xs font-bold text-muted-foreground">검증 성공</p>
            <p className="mt-2 font-bold">후보가 조건을 통과했다</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Ok(())만 돌려주고 저장 상태를 유지한다</p>
          </div>
          <div className="bg-background p-4">
            <p className="text-xs font-bold text-muted-foreground">적용 단계</p>
            <p className="mt-2 font-bold">조건에 맞는 값만 갱신한다</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">저장 상태를 바꾸는 함수가 따로 있다</p>
          </div>
        </div>
      </section>

      <section id="self-check" className="mb-16 scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">U1422로 다시 확인할 다섯 가지</h2>
        <ShortExplainer spec={SECTION_6} />
        <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
          <ol>
            <li>헬리오스 0.11.1이 비콘 API의 JSON을 읽는 호출은 무엇일까?</li>
            <li>JSON을 읽은 뒤 SSZ 루트를 따로 계산하는 이유는 무엇일까?</li>
            <li>Base의 5개와 6개, Electra의 6개와 7개는 자료형을 고를 때와 증명을 확인할 때 각각 어떤 역할을 할까?</li>
            <li>슬롯 11,649,024에서 에포크 364,032와 기간 1,422를 어떻게 구할까?</li>
            <li>GenericUpdate 검증을 마친 뒤에도 LightClientStore가 그대로인 이유는 무엇일까?</li>
          </ol>
        </div>
      </section>
    </>
  );
}
