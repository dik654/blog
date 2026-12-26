import { CodeViewButton } from "@/components/code";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import KvStreamSplitViz from "./viz/KvStreamSplitViz";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

interface Props {
  code: (key: string) => void;
}

export default function Streams({ code }: Props) {
  return (
    <section id="streams" data-teach-level="6" data-calculation-explained className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">10. slot마다 나눌까, 배열 하나로 둘까</h2>
      <KvStreamSplitViz />
      <div className={prose}>
        <p>
          이제 실제 크기로 돌아온다. 서버를 -c 16384, -np 4로 띄우면 cell이 16,384개, slot이 4개 생기는 셈이다. 이 cell들은 slot마다 4,096개씩 따로 둘 수도 있고 배열 하나에 두고 함께 쓸 수도 있는데, 서버 문서에 따르면 slot 수를 auto로 둘 때는 하나로 합친 unified 배열이 기본으로 켜진다.
        </p>
        <p>
          먼저 cell 하나의 무게를 센다. Llama 3.1 8B는 KV head가 8개이고 head 폭이 128이라 한 층의 K 폭이 1,024다. Meta 공식 저장소는 접근 승인을 요구하므로 설정값은 같은 파일을 옮긴 공개 사본에서 읽었다. 아래 장부는 f16 KV를 가정하고 층 32개를 모두 더한다.
        </p>
      </div>
      <CalculationWalkthrough
        title="KV cell 하나와 배열 전체의 byte"
        question="n_ctx 16,384인 f16 KV 배열은 몇 byte일까?"
        scope="Llama 3.1 8B 설정, -ctk·-ctv 기본값 f16, stream 하나가 기준이다. 계산 버퍼와 mask 메모리는 넣지 않았다."
        steps={[
          { label: "한 층의 K 폭", expression: "8 KV head × 128", result: "1,024 원소", reason: "GQA라 query head 32개가 KV head 8개를 나눠 읽으므로 저장은 8개분뿐이다." },
          { label: "한 층의 K와 V", expression: "2 × 1,024 × 2 byte", result: "4,096 byte", reason: "K와 V 두 장을 원소당 2 byte인 f16으로 저장한다." },
          { label: "32층", expression: "4,096 × 32", result: "131,072 byte = 128 KiB", reason: "모든 층이 같은 cell 번호에 자기 K·V를 두니, cell 하나가 32층을 모두 차지한다." },
          { label: "배열 전체", expression: "128 KiB × 16,384", result: "2 GiB", reason: "unified이든 slot별이든 cell 총수가 같아 전체 byte도 같다." },
        ]}
        conclusion="cell 하나는 128 KiB, 16,384 cell은 2GiB다. 나누는 방식이 바꾸는 것은 총량이 아니라 누가 얼마까지 쓸 수 있는지다."
        caveats={["-ctk q8_0처럼 KV를 양자화하면 원소당 byte가 줄어든다.", "층별 device 배치에 따라 이 2GiB가 GPU와 RAM에 나뉜다."]}
      />
      <div className={prose}>
        <p>
          slot별로 나누면 llama-context.cpp가 한 sequence의 상한을 16,384 ÷ 4 = 4,096으로 정한다. 그러면 6,000 token 문서를 넣은 대화는 나머지 세 slot이 500 token씩만 써도 들어가지 못한다. 배열 전체로는 cell 14,884개가 비어 있는데 칸막이가 그 자리를 다른 slot의 몫으로 묶어 두는 것이다.
        </p>
        <p>
          unified 배열이라면 같은 요청이 6,000 + 500 + 500 + 500 = 7,500 cell로 모두 들어간다. 대신 한 대화가 15,000 cell을 쥐면 남는 cell이 1,384개뿐이라 500짜리 셋째 대화는 자리를 찾지 못한다. 앞에서 본 대로 남이 쥔 cell을 빼앗는 경로가 없으니 그 대화는 실패한다.
        </p>
      </div>
      <div className={prose}>
        <p>
          unified에는 계산 쪽 낭비도 따른다. 7,500 cell이 앞에서부터 꽉 찼다면 decode step 하나는 n_kv = 7,680칸을 받는다. 네 query가 저마다 7,680칸에 점수를 매기면 30,720개 중 실제로 남는 점수는 7,500개로 약 24%다. 짧은 대화 하나는 7,680칸 가운데 자기 500칸만 남기니 93% 이상을 버린다.
        </p>
        <p>
          K와 V를 읽는 byte까지 그만큼 늘지는 않는다. 네 query를 한 tile에서 계산하면 같은 7,680 cell을 한 번 읽어 넷이 함께 쓰기 때문이다. (가정) 그래서 unified의 낭비는 주로 점수 계산과 mask 행 크기로 나타나고 slot 수가 늘수록 커진다. 반대로 slot별 stream은 각자 자기 범위만 읽고 끝 tile 생략도 켜진다.
        </p>
        <p>
          이 선택은 서버 옵션으로 정한다. -np가 slot 수를, -kvu와 -no-kvu가 배열을 합칠지를 정하며, --kv-unified-per-slot N은 합친 배열에서도 slot 하나의 문맥을 N으로 묶는다. N = 8,192로 두면 6,000 문서는 받고 15,000 독차지는 막는 중간 지점이 된다.
        </p>
      </div>
      <CodeViewButton label="unified가 아니면 n_ctx를 slot 수로 나누는 줄" onClick={() => code("n-ctx-seq")} />
    </section>
  );
}
