import ProgressiveDetail from "@/components/articles/progressive-detail";
import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUNDARY_SHORT, TRUST_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(boundary) → 6(limits). 책임 경계 목록은 이 글의 해석(제안)이고 공개 표준이 아니다. */
export default function Field() {
  return (
    <>
      <section id="boundary" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 배관 끝은 누구 몫일까: 책임 경계를 계약에 적는 법</h2>
        <ShortExplainer spec={BOUNDARY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            CDU를 두 물길의 경계로 보면 책임도 거기서 갈린다. 서버 쪽 2차 루프는 랙과 CDU를 들이는 쪽이, 건물 쪽 1차 루프는 센터가 맡는 것이 자연스러운 그림이다. 문제는 1차 루프가 CDU에 닿는 접속점에서 무엇을 약속하느냐에 있다.
          </p>
          <p className="leading-7">
            NVIDIA의 참조 설계 페이지는 CDU 용량을 열 부하와 운전 온도와 유량과 시설수 조건과 이중화 목표에 맞춰 확인하라고 한다. 용량이 장비 하나로 정해지지 않고 시설이 대는 물의 조건에 걸려 있다는 뜻이어서, 시설이 댈 수 있는 온도와 유량이 장비가 요구하는 값보다 못하면 CDU가 아무리 커도 열을 못 뺀다.
          </p>
          <p className="leading-7">
            아래 표는 이 글이 정리한 확인 목록이며 공개 표준의 인용이 아니다. 접속점마다 누가 값을 대고 누가 받는지를 숫자로 계약에 적어 두면, 나중에 물이 모자랄 때 어느 쪽이 고칠 일인지를 두고 다투지 않게 된다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">접속점에서 적어 둘 것</th>
                <th className="py-2 pr-3">누가 약속하나</th>
                <th className="py-2">이유</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1차 공급 온도와 변동 폭</td>
                <td className="py-2 pr-3">센터</td>
                <td className="py-2">CDU의 열교환 능력이 이 온도에 달려 있음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1차 유량과 압력</td>
                <td className="py-2 pr-3">센터</td>
                <td className="py-2">유량이 모자라면 열교환기가 열을 못 넘김</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2차 수질과 필터</td>
                <td className="py-2 pr-3">랙을 들이는 쪽</td>
                <td className="py-2">콜드플레이트 유로 보호(수질 기준은 냉각 운영 글)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">누수와 정지 때의 통보와 조치</td>
                <td className="py-2 pr-3">양쪽이 순서를 합의</td>
                <td className="py-2">펌프가 서면 남는 시간이 초 단위</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">랙 가까이 물을 들이는 것 자체</td>
                <td className="py-2 pr-3">센터의 약관</td>
                <td className="py-2">약정에 물을 배제하는 조항이 있을 수 있음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            2차 수질과 펌프가 멈췄을 때 남는 시간은 <Link to="/cs/gpu/dc-cooling-operations#operations">데이터센터 냉각 운영</Link>에 자세히 있다. 여기서 더할 말은 이 목록이 센터를 고를 때 물어볼 질문의 일부가 된다는 것 하나다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 이 숫자를 어디까지 믿어도 되는지</h2>
        <ShortExplainer spec={TRUST_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            계산으로 얻은 값 둘은 믿어도 된다. 29,700m³/h와 144L/분은 물성표와 이상기체식으로 직접 구했고, 식을 다시 풀어도 같은 값이 나온다. 다만 온도차 10K와 유속 2m/s는 가정이라, 온도차를 15K로 올리면 공기는 19,800m³/h, 물은 96L/분으로 비율은 그대로여도 크기는 달라진다.
          </p>
          <p className="leading-7">
            공급자 숫자는 공급자가 자기 제품에 대해 한 말이다. QCT의 115kW와 17kW와 130L/분, Supermicro의 125~135kW와 CDU 용량, NVIDIA의 약 120kW는 각자의 조건에서 나온 값이고 서로 맞춰 보지 않았다. NVIDIA 참조 설계의 CDU 640kW급과 1,350kW급 역시 예시일 뿐 규정값이 아니다.
          </p>
          <p className="leading-7">
            개조의 비용과 기간, 후면 도어 한 개의 열 용량, 침지 통의 바닥 하중, 신축의 실제 층고는 공개 자료로 확인하지 못했다. 백서의 일부 문장은 PDF 추출이 끊겨서 접속부 아래 보호 조치 같은 세부는 읽지 못했다.
          </p>
        </div>
        <ProgressiveDetail
          title="물을 쓰는 센터는 물을 얼마나 쓸까?"
          preview="열이 지나는 길만 다루고 냉각탑의 증발이나 건식 냉각기의 물 사용량은 따로 다룬다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              2차 루프는 닫힌 순환이라 물을 거의 쓰지 않지만, 1차 루프의 열을 어떻게 바깥에 버리느냐에 따라 물 사용량이 크게 달라진다. 그 계산은 <Link to="/cs/gpu/dc-water-use-cooling">물 사용량 글</Link>에서 따로 따라간다. 건식 냉각기는 한 예시일 뿐이고 냉각탑을 쓰는 센터도 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
