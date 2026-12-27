import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RAID_HW_SW_SHORT, RAID_LEVELS_SHORT, RAID_REBUILD_SHORT } from "./viz/raid.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const MD_COMMANDS = `# 디스크 넷으로 RAID 10 장치 하나 만들기 (md, 장치 이름은 예시)
mdadm --create /dev/md0 --level=10 --raid-devices=4 /dev/sda /dev/sdb /dev/sdc /dev/sdd

# 상태 읽기: 한눈에 보기와 자세히 보기
cat /proc/mdstat
mdadm --detail /dev/md0

# 고장 난 디스크를 빼고 새 디스크를 넣기
mdadm /dev/md0 --fail /dev/sdd --remove /dev/sdd
mdadm /dev/md0 --add /dev/sde`;

const MDSTAT_NORMAL = `(예시 출력) 정상: 네 자리 모두 U
md0 : active raid10 sdd[3] sdc[2] sdb[1] sda[0]
      7813773312 blocks super 1.2 512K chunks 2 near-copies [4/4] [UUUU]`;

const MDSTAT_REBUILD = `(예시 출력) RAID 5에서 넷째 디스크를 갈아 끼운 뒤: [4/3], 넷째 자리가 _
md1 : active raid5 sde[4] sdc[2] sdb[1] sda[0]
      11720659968 blocks super 1.2 level 5, 512k chunk, algorithm 2 [4/3] [UUU_]
      [==>..................]  recovery = 12.6% (492364800/3906886656) finish=380.7min speed=149500K/sec`;

/** 본문 대응: 2(raid-levels, 4TB × 4) → 3(raid-rebuild, 12TB 읽고 4TB 씀·7.4시간) → 4(hw-sw-raid, 컨트롤러와 md). */
export default function Raid() {
  return (
    <>
      <section id="raid-levels" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 4TB 디스크 네 개로 만드는 RAID 0, 1, 5, 10</h2>
        <ShortExplainer spec={RAID_LEVELS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            RAID는 디스크 여러 개를 묶어 OS에게 장치 하나로 보이게 하는 방법이다. 묶는 방식마다 번호가 붙어 있고, 번호에 따라 쓸 수 있는 용량, 견디는 고장 수, 쓰기 한 번에 드는 일이 달라진다.
          </p>
          <p className="leading-7">
            그림에서 하늘색 네모가 어느 디스크로 가는지 보면 차이가 드러난다. RAID 0은 조각을 나눠 넷 모두에 쓰므로 16TB를 다 쓰지만 사본이 없다. RAID 1은 같은 것을 두 번 쓰고, RAID 5는 한 줄에 패리티 하나를 더 얹으며, RAID 10은 거울 두 쌍에 나눠 쓴다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 4TB 디스크 4개의 쓸 수 있는 용량"
          question="같은 디스크 네 개를 수준마다 다르게 묶으면 몇 TB를 쓰고 몇 개 고장을 견딜까?"
          scope="디스크 한 개를 4TB로 두고, 파일 시스템과 묶음 정보가 쓰는 몇 퍼센트는 빼고 센다."
          steps={[
            { label: "RAID 0", expression: "4TB × 4", result: "16TB, 고장 0개", reason: "여분이 없어 디스크 하나가 죽으면 전체를 잃는다. 최소 2개." },
            { label: "RAID 1", expression: "4TB × 1 (2개 거울)", result: "4TB, 고장 1개", reason: "두 디스크에 같은 내용을 써서 한 개 분량만 남는다." },
            { label: "RAID 5", expression: "4TB × (4 − 1)", result: "12TB, 고장 1개", reason: "한 개 분량을 패리티에 쓴다. 최소 3개." },
            { label: "RAID 10", expression: "4TB × (4 ÷ 2)", result: "8TB, 쌍마다 1개", reason: "거울 두 쌍이라 절반이 사본이다. 최소 4개." },
            { label: "RAID 6", expression: "4TB × (4 − 2)", result: "8TB, 고장 2개", reason: "패리티가 둘이라 어느 두 개가 죽어도 된다. 최소 4개." },
          ]}
          conclusion="같은 16TB 재료에서 RAID 0은 16TB, RAID 5는 12TB, RAID 10과 RAID 6은 8TB를 내주고, 안전은 그 반대 순서다."
          caveats={["디스크가 6개, 8개로 늘면 RAID 5·6은 잃는 비율이 줄고 RAID 10은 늘 절반이다.", "RAID 10은 죽는 두 개가 같은 쌍이면 데이터를 잃고, 다른 쌍이면 견딘다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            숫자만 보면 RAID 5가 가장 이득 같지만 패리티는 공짜가 아니다. 작은 쓰기 하나에도 옛 데이터와 옛 패리티를 읽고 새 패리티를 계산해 다시 써야 해서, 쓰기가 잦은 데이터베이스에서는 RAID 10이 더 빠르다. 재구성 시간도 RAID 5 쪽이 긴데, 그 시간은 다음 절에서 세어 보자.
          </p>
          <p className="leading-7">
            그래서 고르는 기준은 용도다. 잃어도 다시 만들 수 있는 임시 데이터에는 RAID 0, OS 디스크에는 RAID 1, 쓰기가 많은 데이터에는 RAID 10, 크고 덜 바뀌는 보관 데이터에는 RAID 6을 흔히 고른다. 디스크 종류에 따른 차이는{" "}
            <Link to="/cs/gpu/hw-storage-comparison">스토리지 비교</Link> 글에 있다.
          </p>
        </div>
        <div className="my-6">
          <CitationBlock source="Linux man-pages · md(4), RAID6" citeKey={1} href="https://man7.org/linux/man-pages/man4/md.4.html">
            <q>RAID6 is similar to RAID5, but can handle the loss of any two devices without data loss. Accordingly, it requires N+2 drives to store N drives worth of data.</q>
          </CitationBlock>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            용량과 견디는 고장 수는 위 계산 장부 하나로 정리된다. 다만 "한 개를 견딘다"는 말에는 시간이 빠져 있다. 진짜 위험은 디스크가 죽은 뒤 다시 채워질 때까지의 구간이다.
          </p>
        </div>
      </section>

      <section id="raid-rebuild" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 재구성이 끝나기 전까지 여유는 0개</h2>
        <ShortExplainer spec={RAID_REBUILD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            디스크 하나가 죽어도 RAID 5 장치는 멈추지 않는다. 남은 조각과 패리티로 빠진 조각을 계산해 가며 계속 읽고 쓰는데, 이 상태를 degraded라 부르며 이때부터 남은 여유는 0개다. 새 디스크를 넣어 빠진 내용을 다시 채우는 일이 재구성(rebuild)이다.
          </p>
          <p className="leading-7">
            재구성이 위험한 까닭은 읽는 양에 있다. 빠진 4TB를 만들려면 남은 세 디스크를 처음부터 끝까지, 합쳐 12TB를 읽어야 한다. 평소 몇 달 동안 건드리지 않던 구역까지 한 번에 읽다 보니 숨어 있던 읽기 오류가 하필 이때 드러난다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 재구성에 걸리는 시간"
          question="4TB 디스크 한 개를 다시 채우는 데 얼마나 걸릴까?"
          scope="쓰는 속도를 초당 150MB로 두고(가정), 서비스 요청이 없다고 본다. 실제 속도는 디스크와 부하에 따라 다르다."
          steps={[
            { label: "채울 양", expression: "4TB = 4,000GB", result: "4,000,000MB", reason: "새 디스크 한 개를 처음부터 끝까지 쓴다." },
            { label: "걸리는 초", expression: "4,000,000MB ÷ 150MB/s", result: "약 26,667초", reason: "쓰는 속도가 일정하다고 본 값이다." },
            { label: "시간으로", expression: "26,667초 ÷ 3,600", result: "약 7.4시간", reason: "한 시간은 3,600초다." },
            { label: "읽는 양", expression: "4TB × 3", result: "12TB", reason: "RAID 5는 남은 세 디스크를 모두 읽어야 한 줄을 계산한다." },
          ]}
          conclusion="아무 부하가 없어도 약 7.4시간 동안 여유 0개로 버티고, 그동안 남은 디스크에서 12TB를 읽는다."
          caveats={["md는 다른 입출력이 있으면 재구성 속도를 낮추므로 서비스 중에는 더 걸린다.", "디스크가 16TB면 같은 속도로 약 30시간이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 시간을 줄이는 방법은 몇 가지 있다. 예비 디스크(핫 스페어)를 미리 꽂아 두면 사람이 오기 전에 재구성이 시작되고, 정기적으로 모든 구역을 읽어 보는 점검(scrub)을 돌리면 숨은 읽기 오류를 여유가 있을 때 찾아 고친다. 디스크가 크다면 처음부터 두 개를 견디는 RAID 6이나 거울 방식을 고른다.
          </p>
          <p className="leading-7">
            같은 날 같은 상자에서 꺼낸 디스크 네 개는 비슷한 때 닳는다. 하나가 죽었다면 다음 것도 멀지 않다고 보는 편이 맞으니, 고장 알림은 "내일 갈자"가 아니라 "지금 여유가 0개"로 읽어야 한다.
          </p>
          <p className="leading-7">
            마지막 장면이 이 절의 결론이다. RAID는 디스크가 죽는 고장만 막는다. 실수로 지운 파일, 랜섬웨어의 암호화, 프로그램의 잘못된 쓰기는 모든 디스크에 즉시 똑같이 반영되고, 서버가 통째로 타거나 도난당해도 마찬가지다. 이런 일에서 데이터를 되돌리는 것은 다른 장치, 다른 장소에 둔 백업뿐이다.
          </p>
          <p className="leading-7">
            백업을 실제로 쓸 수 있는지는 복구해 봐야만 안다. 그 시험과 실제 사고는{" "}
            <Link to="/cs/cloud/expiry-certs-secrets-backup#operations">날짜가 되면 터지는 것</Link> 글과{" "}
            <Link to="/cs/isms-aml/isms-backup-recovery">백업 및 재해복구</Link> 글에서 다룬다. 여기서는 RAID와 백업이 서로를 대신하지 못한다는 것만 가져가면 된다.
          </p>
        </div>
      </section>

      <section id="hw-sw-raid" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 누가 묶는가: 컨트롤러 카드와 Linux md</h2>
        <ShortExplainer spec={RAID_HW_SW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            1절의 장면으로 돌아가 보자. 디스크 네 개를 꽂았는데 설치 화면에 하나만 보인다면, 서버 안의 RAID 컨트롤러가 이미 넷을 묶어 내놓은 것이다. 하나도 안 보인다면 컨트롤러가 아직 아무것도 묶지 않았고, 묶지 않은 디스크는 OS에 넘기지 않는 모드일 가능성이 크다.
          </p>
          <p className="leading-7">
            하드웨어 RAID는 카드가 패리티 계산과 쓰기 캐시를 맡는다. OS는 묶인 결과만 보므로 설치가 단순하고, 캐시를 지키는 배터리나 축전기가 있으면 정전 때 쓰던 데이터를 지킨다. 대신 디스크 상태가 카드 뒤에 숨어서, 고장을 보려면 카드의 도구나 BMC 화면을 따로 읽어야 한다.
          </p>
          <p className="leading-7">
            소프트웨어 RAID에서는 Linux 커널의 md 드라이버가 같은 일을 한다. 디스크 넷이 OS에 그대로 보이고 그 위에 <code>/dev/md0</code> 같은 장치가 생기며, 관리 명령은 <code>mdadm</code>, 상태는 <code>/proc/mdstat</code> 한 파일로 읽는다. 묶음 정보가 디스크 자체에 적혀 있어 다른 서버에 옮겨 꽂아도 다시 조립된다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MD_COMMANDS}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MDSTAT_NORMAL}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MDSTAT_REBUILD}</code>
          </pre>
          <p className="leading-7">
            읽는 법은 대괄호 두 개다. <code>[4/3]</code>은 자리 넷 중 셋만 살아 있다는 뜻이고 <code>[UUU_]</code>의 밑줄이 빠진 자리이며, 그 아래 줄의 recovery가 재구성 진행률, finish가 남은 시간의 추정이다. 예시의 380.7분은 6절에서 계산한 약 7.4시간 가운데 아직 남은 87.4%와 거의 같다.
          </p>
          <p className="leading-7">
            둘을 겹쳐 쓰지는 않는다. 컨트롤러가 묶은 장치 위에 md를 또 올리면 디스크 고장을 카드가 삼켜, md는 아무 일도 없다고 말한다. md를 쓸 때는 카드를 디스크를 그대로 넘기는 모드로 두거나 묶는 기능이 없는 단순 연결 카드를 쓴다.
          </p>
          <p className="leading-7">
            어느 쪽이든 감시가 그 창을 읽고 있어야 한다. degraded가 된 묶음이 몇 주 동안 아무도 모르게 돌다가 둘째 디스크가 죽는 것이 가장 흔한 데이터 손실 경로다. 구조는 여기까지로 충분하고, 남은 일은 이 장치 위에 공간을 나누는 것이다.
          </p>
        </div>
      </section>
    </>
  );
}
