import ShortExplainer from "@/components/viz/ShortExplainer";
import { FACE_NEGATIVE_GATE } from "./viz/sections.shorts";
const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "Zhang et al., Adding Conditional Control to Text-to-Image Diffusion Models (ControlNet)", href: "https://arxiv.org/abs/2302.05543", note: "깊이·윤곽 같은 공간 조건과 영으로 초기화한 합성곱으로 붙이는 방식을 설명한 초록" },
  { label: "Meng et al., SDEdit", href: "https://arxiv.org/abs/2108.01073", note: "입력에 노이즈를 더한 뒤 되돌려 충실도와 사실성의 균형을 잡는다는 초록" },
  { label: "Ho & Salimans, Classifier-Free Diffusion Guidance", href: "https://arxiv.org/abs/2207.12598", note: "가이던스 세기가 충실도와 다양성을 교환한다는 초록" },
];

export default function NegativeGate() {
  return (
    <section id="negative-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">제어 경로를 평가하고 실패한 경로까지 남기는 점검표</h2>
        <ShortExplainer spec={FACE_NEGATIVE_GATE} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          앞 절들을 한 표로 묶으면 제어 경로 하나를 평가하는 점검표가 된다. 입력 쪽에서 출력 쪽으로 가며, 앞 단계를 통과했을 때만 다음 줄로 간다.
        </p>
        <ol className="my-4 space-y-2 pl-5 text-base leading-7">
          <li className="list-decimal">합격 기준을 실험 전에 적는다(예: 입력 네 개가 모두 서로 다른 사람으로 판정).</li>
          <li className="list-decimal">면 법선의 내적이 양수인 면의 수를 센다. 0이면 감김 순서를 고친다.</li>
          <li className="list-decimal">제어 신호는 렌더러에서 직접 꺼낸다. 추정기를 거쳤다면 그 의견이 섞였다고 적는다.</li>
          <li className="list-decimal">전달률 η를 여러 제어 세기에서 같은 지표로 잰다.</li>
          <li className="list-decimal">시드만 바꾼 대조 묶음을 만들어 η와 쌍 유사도를 비교한다.</li>
          <li className="list-decimal">강도별 검출 성공률을 적고, 검출이 무너지는 구간은 후보에서 뺀다.</li>
        </ol>
        <p className="leading-7">
          이 점검표가 말해 주는 것은 한 경로가 통과했는지이지, 3D 형태로 얼굴을 제어하는 모든 접근이 되는지 안 되는지가 아니다. 경로를 바꾸면 같은 표를 다시 돌려야 한다.
        </p>
        <p className="leading-7">
          실패한 경로의 기록은 지우지 않는다. 같은 발상이 다시 나왔을 때 같은 라운드를 되풀이하지 않게 해 주고, 다른 경로에서 같은 축이 움직이지 않는다는 관찰과 맞물리면 원인을 방법이 아니라 모델 쪽에서 찾게 해 주기 때문이다. 서로 다른 인물이 필요하다면 참조 이미지에서 정체성을 가져오는 쪽이 대안이다.
        </p>
        <p className="leading-7">
          방법론으로 남는 것은 셋이다. 같은 조정을 두 번 하고도 변화가 없으면 세 번째를 하지 말고 잴 것, 고정해 둔 변수를 의심하고 대조군을 붙일 것, 지표가 좋아지는 쪽으로 밀기 전에 그 끝점의 이미지를 직접 볼 것이다.
        </p>
      </div>
      <div className="not-prose my-6 rounded-lg border p-4 text-base leading-7">
        <p className="font-semibold">확인한 자료</p>
        <ul className="my-2 space-y-1 pl-5">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-semibold">확인하지 못한 것</p>
        <p>
          세 자료 모두 초록만 열어 확인했으므로 본문의 실험은 읽지 않은 상태다. OpenGL 면 컬링 규칙(반시계가 앞면)은 Khronos 문서의 접속이 거부되어 열지 못했고, 일반적으로 알려진 기본값으로만 적었다. 조잡한 메쉬가 형태를 더 잘 보존한다는 가설과 제어 세기의 최적 구간은 근거 자료가 없어 직접 재야 할 것으로 남겼다.
        </p>
      </div>
    </section>
  );
}
