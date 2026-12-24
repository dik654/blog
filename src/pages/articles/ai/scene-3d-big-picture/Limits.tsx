const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  {
    label: "NeRF 논문 (arXiv 2003.08934)",
    href: "https://arxiv.org/abs/2003.08934",
    note: "학습 1~2일, 렌더 약 30초, 약 5MB를 HTML 판에서 확인",
  },
  {
    label: "3D Gaussian Splatting 논문 (arXiv 2308.04079)",
    href: "https://arxiv.org/abs/2308.04079",
    note: "Table 1의 Mip-NeRF 360 장면 결과(Mip-NeRF 360 48시간·0.06 FPS·8.6MB, 3DGS 30K 41분 33초·134 FPS·734MB), A6000 조건, 가우시안 100만~500만 개를 HTML 판에서 확인",
  },
  {
    label: "VGGT 논문 (arXiv 2503.11651)",
    href: "https://arxiv.org/abs/2503.11651",
    note: "초록의 입력(한 장에서 수백 장), 출력(카메라 값·점 지도·깊이 지도·3D 점 궤적), 1초 미만 주장을 확인. 세부 방법과 표는 열지 않음",
  },
  {
    label: "World Labs · Marble 발표 글 (2025-11-12)",
    href: "https://www.worldlabs.ai/blog/marble-world-model",
    note: "입력(글·이미지·영상·거친 3D 배치)과 내보내기(가우시안·메시·영상) 서술을 확인. 제작사 주장",
  },
];

/** 본문 대응: sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것이 있습니다. 사진 120장은 설명용 가정이고, 여섯 저장 방식의 장단은 이 장의 공통 정리이지 한 논문의 표가 아닙니다. 고전 파이프라인(SfM, MVS)의 단계별 설명은 이 글에서 원문을 열지 않았고 뒤 글에서 확인합니다.
          </p>
          <p className="leading-7">
            2026-12 기준의 제품 현황은 이 글에서 다시 열어 보지 않았습니다. Marble 발표 글 이후의 변경과 다른 월드 생성 제품의 입력·출력은 확인하지 못해 쓰지 않았습니다. 3D 그림은 설명용 장면이며 사진에서 복원한 결과가 아닙니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 방을 점 구름으로 저장하고 아주 가까이 가서 보면 무엇이 보일까요? (답: 점 사이가 비어 구멍이 납니다, 4절)
          </p>
          <p className="leading-7">
            학습 시간이 41분이고 렌더가 시점마다 한 번이라면, 뷰어에서 한 시간 동안 돌려 볼 때 학습은 몇 번 일어날까요? (답: 장면마다 한 번이라 이미 끝난 한 번뿐입니다, 3절)
          </p>
          <p className="leading-7">
            치수를 재야 하는 점검 업무에 어느 쪽 표현이 맞고, 왜 그럴까요? (답: 기하를 저장하는 쪽입니다. 방사장과 가우시안은 모양이 부산물이어서 표면이 흐릴 수 있습니다, 4절)
          </p>
          <p className="leading-7">
            뷰어에서 의자 뒤가 매끈하게 채워져 보인다면 복원일까요 생성일까요? (답: 사진에 없는 곳이면 지어낸 것일 가능성이 큽니다. 어떻게 만들었는지 확인해야 합니다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
