import SeedAxisViz from "./viz/SeedAxisViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function SeedNull() {
  return (
    <section id="seed-null" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">시드만 바꾼 묶음이 서로 다른 인물인지 가리는 법</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          시드는 확산 모델이 노이즈에서 출발하는 지점을 정하는 난수입니다. 시드를 바꾸면 그림이 달라지는 것은 확실하지만, 달라진 것이 인물인지 포즈와 조명인지는 얼굴 판정으로 따로 재야 합니다.
        </p>
        <p className="leading-7">
          설계는 단순합니다. 묘사 문장·모델·샘플러·단계 수를 모두 고정하고 시드만 바꾼 묶음을 만든 뒤, 모든 쌍에서 얼굴 임베딩 유사도를 계산해 같은 사람으로 판정되는 쌍의 비율을 셉니다.
        </p>
        <p className="leading-7">
          이 비율에는 두 기준을 같이 적어야 읽힙니다. 같은 설정과 같은 시드로 두 번 뽑은 쌍의 유사도가 바닥(재현 오차)이고, 서로 다른 사람을 일부러 모은 묶음의 쌍 유사도가 천장입니다. 시드 묶음이 바닥 가까이 있으면 시드는 인물을 바꾸지 못한 것입니다.
        </p>
      </div>
      <SeedAxisViz />
      <div className={PROSE}>
        <p className="leading-7">
          시드의 효과는 확산 모델이 조건을 얼마나 세게 따르는지에도 달려 있습니다. 분류기 없는 가이던스 논문은 가이던스를 키우면 표본 충실도를 얻는 대신 모드 범위(다양성)를 잃는 교환이 있다고 보고합니다. 그래서 가이던스 값도 고정 목록에 적어야 합니다.
        </p>
        <p className="leading-7">
          같은 방식으로 묘사 축도 재야 합니다. 코·눈·체형처럼 축을 하나씩 바꾼 묶음을 만들고, 축마다 쌍 유사도가 바닥에서 얼마나 떨어지는지 비교합니다. 모델이 단어에 반응하지 않는 축은 문장을 아무리 바꿔도 바닥에 붙어 있습니다.
        </p>
        <p className="leading-7">
          한 축만 움직이는 경우의 함정은 다른 축의 기본값입니다. 나이와 성별과 체형을 고정해 두면 변동이 줄어서 시드와 묘사 모두 효과가 없어 보일 수 있으므로, 축 고정 여부도 비교 표의 조건 칸에 적습니다.
        </p>
      </div>
    </section>
  );
}
