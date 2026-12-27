import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DIAGNOSE_SHORT, LIMITS_SHORT, PREDICT_SHORT } from "./viz/field.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const LSBLK_OUTPUT = `(예시 출력) lsblk — 디스크 넷 → md0 → vg0의 LV 셋이 쌓인 모양
NAME           SIZE TYPE   MOUNTPOINTS
sda            3.6T disk
└─md0          7.3T raid10
  ├─vg0-root    50G lvm    /
  ├─vg0-var    150G lvm    /var
  └─vg0-data     2T lvm    /data
sdb            3.6T disk
└─md0          7.3T raid10
  └─ (같은 md0, 이하 생략)`;

/** 본문 대응: 6(diagnose, 흔한 고장 다섯 가지) → 7(limits, 버전 차이) → review(prediction-questions). 질문은 공유 숫자(4TB × 4, 12TB, 7.4시간, 5.85T)를 그대로 쓴다. */
export default function Field() {
  return (
    <>
      <section id="diagnose" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 흔한 고장 다섯 가지와 좁히는 순서</h2>
        <ShortExplainer spec={DIAGNOSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            서버를 올리다 막히는 자리는 대개 정해져 있다. 좁히는 순서도 이 글의 순서와 같아서, 아래층이 맞는지 먼저 보고 위로 올라간다. 디스크가 보이는지, 묶음이 온전한지, 풀에 공간이 있는지, 파일 시스템이 찼는지의 순서다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{LSBLK_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            <code>lsblk</code> 한 번이면 층이 어떻게 쌓였는지 보인다. 예시에서 4TB 디스크가 3.6T로 보이는 것은 8절에서 본 단위 차이다. 이 모양을 머리에 둔 채 아래 다섯 장면을 보자.
          </p>
          <h3 className="mt-8 text-xl font-semibold">장면별로 좁히기</h3>
          <ol>
            <li>
              <strong>설치 화면에 디스크가 없거나 하나만 보인다.</strong> 원인은 컨트롤러다. 하나만 보이면 이미 묶인 것이고, 없으면 아직 묶지 않았거나 디스크를 그대로 넘기지 않는 모드다. BMC 원격 화면으로 컨트롤러 설정에 들어가 묶음을 만들거나 넘기는 모드로 바꾼다(7절).
            </li>
            <li>
              <strong>설치는 끝났는데 재부팅하면 부팅할 장치가 없다고 나온다.</strong> 설치할 때의 부팅 방식과 지금 설정이 다르거나, 부팅 순서에서 OS 디스크가 뒤에 있다. 4절의 부팅 방식과 순서를 다시 본다.
            </li>
            <li>
              <strong><code>/proc/mdstat</code>에 <code>[4/3]</code>이 보인다.</strong> 디스크 하나가 빠져 여유가 0개다. <code>mdadm --detail</code>로 어느 자리인지, BMC의 이벤트 기록과 디스크 자가 진단으로 실제 고장인지 확인하고, 2절의 자산 기록으로 칸을 찾아 교체한다. 재구성이 끝나 <code>[4/4]</code>가 될 때까지 지켜본다(6절).
            </li>
            <li>
              <strong><code>/var</code>가 100%다.</strong> 먼저 무엇이 찼는지 가리고 치울 수 있으면 치운다. 늘려야 하면 <code>vgs</code>로 풀의 남은 공간을 본 뒤 <code>lvextend -r</code>로 더하고, 풀도 비었으면 장치를 더하는 것이 먼저다(8절).
            </li>
            <li>
              <strong>SSH 설정을 바꾼 뒤 아무도 못 들어간다.</strong> 열어 둔 세션이 있으면 거기서 되돌린다. 없으면 BMC 원격 화면으로 들어가 설정을 고치고 <code>sshd -t</code>를 통과시킨 뒤 다시 읽게 한다(3절, 9절).
            </li>
          </ol>
          <p className="leading-7">
            다섯 장면 가운데 셋이 BMC로 끝난다. 원격 관리 입구를 처음에 제대로 열어 두는 일이 왜 둘째 칸인지가 여기서 드러난다. 재발을 막는 길도 같아서, 묶음 상태와 남은 공간을 감시에 넣고 설정은 손이 아니라 코드로 넣는다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 이 순서가 맞지 않는 곳, 버전마다 다른 것</h2>
        <ShortExplainer spec={LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글의 순서는 직접 산 서버를 직접 올리는 경우에 맞는다. 클라우드의 가상 서버에는 전원 확인도, BMC도, RAID도 없다. 제공자가 그 층을 맡으므로 사용자는 8절의 디스크 나누기와 9절의 잠그기부터 시작한다. 반대로 수백 대를 한꺼번에 올릴 때는 이 순서 전체를 네트워크 부팅과 자동 설치로 돌린다.
          </p>
          <p className="leading-7">
            숫자에도 경계가 있어서, 재구성 속도 초당 150MB와 관리망 주소는 설명을 위한 가정이다. 실제 재구성 시간은 디스크 종류, 묶음 수준, 서비스 부하에 따라 몇 배씩 달라지므로 직접 재야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="RAID 10이 꼭 디스크 네 개여야 할까?"
          preview="거울 쌍을 잇는 전통적 RAID 1+0은 최소 4개지만, Linux md의 raid10은 배치 방식이 달라 더 적은 수로도 만들 수 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              md의 raid10은 "거울 쌍을 만든 뒤 잇는다"가 아니라 "블록마다 사본을 정한 수만큼 여러 디스크에 흩는다"로 정의된다. 그래서 디스크 수가 사본 수의 배수가 아니어도 되고, near·far·offset이라는 배치 방식을 고른다. 이 글의 "쌍마다 1개"는 디스크 4개, 사본 2개의 기본 배치를 말한다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className="my-6">
          <CitationBlock source="Linux man-pages · md(4), RAID10" citeKey={3} href="https://man7.org/linux/man-pages/man4/md.4.html">
            <q>RAID10 provides a combination of RAID1 and RAID0, and is sometimes known as RAID1+0. Every datablock is duplicated some number of times, and the resulting collection of datablocks are distributed over multiple drives.</q>
          </CitationBlock>
        </div>
        <ProgressiveDetail
          title="XFS는 정말 줄일 수 없을까?"
          preview="운영에서는 줄일 수 없다고 보는 것이 안전하다. 최근 도구 설명서에는 아주 제한된 줄이기만 적혀 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              xfs_growfs 설명서는 이름 그대로 늘리는 도구이고, 최근 판에는 마지막 할당 구역의 일부만 줄이는 기능이 구현되어 있다고 적혀 있다. 원하는 크기로 자유롭게 줄이는 기능이 아니므로 설계할 때는 "늘리기만 된다"로 두는 편이 맞는다. ext4는 마운트를 푼 상태에서 줄일 수 있다.
            </p>
            <p className="leading-7">
              <code>lvextend -r</code>가 안에서 파일 시스템을 늘리는 방식도 LVM 버전에 따라 다르다. 쓰는 배포판의 설명서에서 <code>--resizefs</code> 항목을 확인하고, 처음 쓰는 조합은 시험 서버에서 먼저 해 본다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="SSH 기본값은 어디서나 같을까?"
          preview="아니다. 원본 설명서의 기본값과 배포판이 넣어 둔 설정이 다를 수 있어, 기본값에 기대지 말고 명시한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              OpenSSH 설명서 기준으로 PermitRootLogin의 기본은 prohibit-password이고 PasswordAuthentication의 기본은 yes다. 배포판과 설치 이미지는 이 값을 바꿔 놓기도 하고, 조각 설정 파일이 뒤에서 덮어쓰기도 한다. 그래서 원하는 값을 직접 적고, 적용된 값은 <code>sshd -T</code>로 읽어 확인한다.
            </p>
            <p className="leading-7">
              원격 관리 쪽에도 세대 차이가 있다. IPMI는 오래된 규격이라 새 장비에서는 Redfish를 먼저 쓰고, IPMI를 네트워크로 열어 둘지는 따로 정한다. 어느 규격이든 관리망 밖에서 닿지 않게 하는 원칙은 같다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            정리하면, 서버를 올리는 일은 아래층이 위층의 전제가 되는 순서이고 각 층에서 정할 것은 "고장 나면 무엇이 남는가"다. 4TB 네 개의 예에서 RAID는 디스크 한두 개의 고장을, LVM의 남은 공간은 예측 실패를, 관리망의 BMC는 OS의 고장을 받아 내며, 받아 내지 못하는 것은 백업의 몫이다.
          </p>
          <p className="leading-7">
            그러면 이 서버 수십 대에 같은 설정을 한꺼번에 넣다가 중간에 실패하면 어떻게 될까? 그 질문은{" "}
            <Link to="/cs/cloud/ops-automation-partial-failure">운영 자동화의 부분 실패</Link> 글로 이어진다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과는 어떻게 달라질까</h2>
        <ShortExplainer spec={PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            4TB 디스크가 네 개가 아니라 여섯 개라면 RAID 5, RAID 6, RAID 10의 쓸 수 있는 용량은 각각 몇 TB일까? 견디는 고장 수는 어떻게 달라질까? (답: 5절)
          </p>
          <p className="leading-7">
            디스크를 16TB짜리로 바꾸고 재구성 속도가 그대로 초당 150MB(가정)라면 여유 0개로 버티는 시간은 얼마나 될까? 이때 RAID 5를 계속 써도 될까? (답: 6절)
          </p>
          <p className="leading-7">
            8절의 풀에서 처음부터 data에 남은 공간을 전부 줬다고 하자. 석 달 뒤 <code>/var</code>가 가득 찼을 때 할 수 있는 일은 무엇이고, 왜 남겨 둔 경우보다 어려울까? (답: 8절)
          </p>
          <p className="leading-7">
            SSH 설정을 고친 뒤 세션을 닫았는데 새 접속이 거부된다. 서비스 망으로는 들어갈 길이 없을 때 남은 입구는 무엇이고, 그 입구가 서비스 망에 함께 있었다면 무엇이 문제일까? (답: 3절, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
