import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_4 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { usdcCodeRefs } from "./codeRefs";
import { cctpTree, stablecoinTree } from "./fileTrees";
import CctpDestinationChecksViz from "./viz/CctpDestinationChecksViz";
import UsdcLifecycleViz from "./viz/UsdcLifecycleViz";

const STABLECOIN_COMMIT = "fc85788bc7c23cefe3df1a757133048bfddadeaa";
const CCTP_COMMIT = "a92a2b4e7e6ef99bf0b05dca71780f5ec190e729";

export default function ModernUsdcArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6 scroll-mt-20">
        <p className="text-sm font-semibold text-primary">USDC를 읽는 세 가지 기준</p>
          <h2 className="max-w-4xl break-keep text-3xl font-bold tracking-tight">USDC를 가진 사람은 누구나 1달러를 받을 수 있을까?</h2>
          <UsdcLifecycleViz />
          <p className="text-lg leading-8 text-foreground/90">은행 계좌의 달러가 그대로 블록체인에 들어가는 것은 아니다. Circle은 준비금을 보유하고 조건을 충족한 사람에게 1 USDC당 1달러를 지급하겠다고 약속한다. 각 체인의 공식 USDC 계약에는 이렇게 발행한 토큰이 몇 단위 유통되는지 남는다.</p>
        <p className="text-lg leading-8 text-foreground/90">한 고객이 100달러를 입금해 이더리움(Ethereum)에서 100 USDC를 받았다고 하자. 이 중 25는 체인 간 전송 프로토콜인 CCTP를 통해 베이스(Base)로 옮기고 40은 다시 달러로 상환한다. 은행과 발행자, 두 체인과 CCTP의 기록에는 이 거래가 어떻게 남을까?</p>
        <p>“USDC는 1달러다”라는 말을 들으면 세 가지를 구분해 보자. Circle에 직접 1달러를 청구할 자격이 있을까? 체인에 기록된 공급량에 맞춰 준비금이 쌓여 있을까? 지금 거래소에서 실제로 1달러에 팔 수 있는지도 별개의 문제다.</p>

        <ContentBoundary article="usdc-circle" />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            [
              "체인에 남는 기록",
              "토큰 잔액과 공급량",
              "누가 몇 USDC를 가졌는지, 발행과 소각으로 총량이 어떻게 달라졌는지 기록한다.",
            ],
            [
              "약관이 정하는 범위",
              "직접 상환을 청구할 권리와 조건",
              "Circle Mint 계정과 지역, 고객 확인(KYC), 법적 제한에 관한 조건을 충족해야 직접 상환할 수 있다.",
            ],
            [
              "시장에서 정해지는 값",
              "현재 거래 가격",
              "거래소의 유동성과 상환 창구 접근성, 은행과 발행자를 보는 시각에 따라 1달러 근처에서도 가격이 달라진다.",
            ],
          ].map(([scope, title, body]) => (
            <article key={scope} className="min-w-0 bg-background p-4">
              <p className="text-xs font-bold text-primary">{scope}</p>
              <h3 className="mt-2 break-keep text-sm font-black">{title}</h3>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">
                {body}
              </p>
            </article>
          ))}
        </div>

        <div id="paper-circle-terms" className="scroll-mt-24">
          <CitationBlock
            source="Circle · USDC Terms · 2026-10-15"
            citeKey={1}
            href="https://www.circle.com/legal/usdc-terms"
          >
            <p><strong>질문</strong> 토큰을 가진 사람은 누구나 Circle에 직접 상환을 청구할 수 있을까?</p>
            <p><strong>근거</strong> 약관은 유럽경제지역(EEA) 밖의 이용자를 Type A와 B로 구분한다. Circle Mint 계정과 1:1 발행·상환 조건, 제3자 시장 가격과 예금보험이 적용되지 않는다는 점도 밝힌다.</p>
            <p><strong>적용 문서</strong> 2026년 10월 15일 개정판을 썼다. EEA 보유자에게는 별도의 암호자산시장법(MiCA) 백서가 있다.</p>
            <p><strong>확인 범위</strong> 직접 상환에 필요한 법적 조건과 계정 자격을 확인한다. 약관상 보유자는 준비금 이자를 청구할 수 없다.</p>
            <p><strong>한계</strong> 개별 보유자의 자격이나 즉시 지급, 제3자 거래소의 1달러 가격은 보장하지 않는다. 법률 자문을 대신할 수도 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="issuance-redemption" className="space-y-6 scroll-mt-20">
        <p className="text-sm font-semibold text-primary">01 · 100달러를 입금한 뒤 상환받기까지</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">토큰을 발행하거나 소각할 때 은행 기록도 확인하는 이유</h2>
          <ShortExplainer spec={SECTION_2} />
          <p>이 예에서 자격을 갖춘 Circle Mint 고객이 입금한 100달러는 먼저 은행 정산을 마쳐야 한다. 정산이 확정되면 승인된 발행자(minter)가 고객이 선택한 체인의 계약을 호출한다. 이더리움 가상 머신(EVM)용 참조 계약이 확인하는 항목은 일시 중지 여부와 발행 권한, 차단 목록과 남은 발행 한도다. 조건을 모두 충족해야 고객 잔액과 총공급량이 함께 100씩 늘어난다.</p>
        <p>상환 요청에 따라 40 USDC를 소각하면 체인의 공급량은 40 줄어든다. 소각 기록에는 고객 은행 계좌에 40달러가 들어갔는지 나오지 않는다. 상환이 끝났는지 알려면 은행의 지급 기록까지 확인해야 한다.</p>

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton
            label="승인된 발행자의 mint 호출"
            onClick={() =>
              sidebar.open("fiat-token-mint", usdcCodeRefs["fiat-token-mint"])
            }
          />
          <CodeViewButton
            label="공급량과 잔액을 줄이는 burn 호출"
            onClick={() =>
              sidebar.open("fiat-token-burn", usdcCodeRefs["fiat-token-burn"])
            }
          />
        </div>

        <ExplainedFormula
          question="공급량이 잠시 줄었을 때 처음 입금한 100달러를 어디서 찾을까?"
          idea="한 고객의 거래만 따로 보자. 유통량에 발행 대기량, CCTP 이동 대기량, 은행 지급 대기액을 더하면 처리 중인 몫도 추적할 수 있다."
          formula={String.raw`V=I+\sum_c S_c+X+P`}
            mobileFormula={String.raw`V=I+\sum_c S_c+X+P`}
          annotatedFormula={String.raw`\begin{aligned}V&=\underbrace{I}_{\text{발행 대기}}+\underbrace{\sum_c S_c}_{\text{체인별 공급량 합}}\\&\quad+\underbrace{X}_{\text{이동 대기}}+\underbrace{P}_{\text{은행 지급 대기}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`I`,
              annotation: [
                "100달러를 입금하고 발행을 기다리면 100",
                "발행을 마치면 0",
              ],
            },
            {
              expression: String.raw`\sum_c S_c`,
              annotation: [
                "이더리움과 베이스의 공식 토큰 계약에 남은 공급량의 합",
                "발행 뒤 100, CCTP로 보내려고 소각한 직후 75",
              ],
            },
            {
              expression: String.raw`X`,
              annotation: [
                "출발지에서 소각하고 목적지에서 발행하기 전까지 메시지에 남은 수량",
                "25를 소각한 직후 25, 목적지에서 발행한 뒤 0",
              ],
            },
            {
              expression: String.raw`P`,
              annotation: [
                "상환하려고 소각한 뒤 은행에서 지급하기 전의 금액",
                "40을 소각한 직후 40, 달러를 지급한 뒤 0",
              ],
            },
          ]}
          terms={[
            {
              symbol: "V",
              name: "사례의 추적 합계",
              description:
                "한 고객의 발행과 이동, 상환 내역을 빠짐없이 확인하기 위한 합계다.",
            },
            {
              symbol: "I",
              name: "발행 대기액",
              description: "고객의 달러 입금이 정산되고 토큰 발행을 기다리는 금액이다.",
            },
            {
              symbol: String.raw`S_c`,
              name: "체인 c의 공식 발행량",
              description: "같은 세대의 계약에서 같은 기준 시점으로 읽은 체인별 공급량이다.",
            },
            {
              symbol: "X",
              name: "CCTP 이동 대기량",
              description: "출발지에서 소각을 마치고 목적지에서 발행을 기다리는 수량이다.",
            },
            {
              symbol: "P",
              name: "은행 지급 대기액",
              description: "상환용 토큰을 소각한 뒤 은행이 아직 지급하지 않은 금액이다.",
            },
          ]}
          assumptions={[
            "한 고객의 100·25·40 사례에서 CCTP 수수료를 0으로 가정한다.",
            "체인에서 거래가 확정됐는지 보고 발행자와 은행의 처리 기록도 단계별로 확인한다.",
            "이 식은 설명을 위해 만들었다. Circle의 일반회계원칙(GAAP)에 따른 회계나 월간 준비금 인증에 쓰이는 식과 구분한다.",
            "실제 준비금은 수익과 비용, 다른 고객의 거래로도 바뀌므로 V와 항상 같다고 가정하지 않는다.",
          ]}
          interpretation="입금 직후 I=100이고 발행 뒤 S=100이다. CCTP에서 소각하면 S=75, X=25가 되고 목적지에서 발행하면 S=100으로 돌아온다. 40을 상환하려고 소각하면 S=60, P=40이다. 은행이 지급하면 S=60, P=0으로 이 거래의 추적 합계도 줄어든다."
        />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            [
              "Circle Mint 고객",
              "조건을 충족한 뒤 직접 상환",
              "계정 상태와 고객 확인(KYC), 지역과 법적 제한, 수수료 조건을 확인해 Circle에 직접 상환을 요청한다.",
            ],
            [
              "일반 지갑 보유자",
              "토큰 보유와 조건부 권리",
              "EEA 밖에서 Circle Mint 적격 계정을 등록하지 못한 사람은 직접 상환이 제한된다. 거래소나 현금과 토큰을 바꿔 주는 업체를 이용할 수 있다.",
            ],
            [
              "거래소 이용자",
              "제3자 가격과 출금 경로",
              "거래소에서 USD와 USDC를 교환하는 계약은 Circle에 직접 상환을 청구하는 약정과 별개다.",
            ],
          ].map(([actor, right, detail]) => (
            <article key={actor} className="min-w-0 bg-background p-4">
              <p className="text-xs font-bold text-primary">{actor}</p>
              <h3 className="mt-2 break-keep text-sm font-black">{right}</h3>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">
                {detail}
              </p>
            </article>
          ))}
        </div>

        <p>EEA에서는 Circle SAS와 MiCA 백서가 정한 준비금과 상환 절차도 살핀다. EEA 밖 약관의 ‘Circle LLC 한 곳’이라는 표현을 모든 지역에 적용할 수 없다. 서로 바꿔 쓸 수 있는 같은 USDC라도 보유자의 지역에 따라 법적 발행 주체와 적용 문서가 다를 수 있다.</p>

        <div id="paper-circle-mica" className="scroll-mt-24">
          <CitationBlock
            source="Circle · MiCA USDC White Paper"
            citeKey={2}
            href="https://www.circle.com/legal/mica-usdc-whitepaper"
          >
            <p><strong>질문</strong> EEA 보유자에게 적용되는 발행 주체와 준비금, 상환 절차는 다른 지역과 어떻게 다를까?</p>
            <p><strong>근거</strong> Circle SAS의 MiCA에 따른 발행과 EEA 준비금, Circle LLC 발행분과의 대체 가능성, EEA 보유자의 절차를 설명한다.</p>
            <p><strong>전제</strong> 적용할 백서와 보유자의 실제 관할, 자격을 함께 확인해야 한다.</p>
            <p><strong>확인 범위</strong> EEA 규제 문서에서 발행 주체와 준비금, 이의 제기 절차를 읽는다.</p>
            <p><strong>한계</strong> 모든 나라의 규제와 세무 처리를 다루지 않으며 개별 보유자에 대한 법적 판단을 대신할 수 없다.</p>
          </CitationBlock>
        </div>

        <div id="paper-stablecoin-evm" className="scroll-mt-24">
          <CitationBlock
            type="code"
            citeKey={3}
            source={`circlefin/stablecoin-evm · ${STABLECOIN_COMMIT.slice(0, 8)}`}
            href={`https://github.com/circlefin/stablecoin-evm/tree/${STABLECOIN_COMMIT}`}
          >
            <p><strong>질문</strong> 공식 USDC의 발행과 소각 권한, 일시 중지, 차단 목록과 계약 변경은 공급량 관리와 어떻게 연결될까?</p>
            <p><strong>근거</strong> FiatToken 코드에서 실행 권한을 확인하고 공급량과 잔액을 갱신하는 규칙을 읽을 수 있다.</p>
            <p><strong>버전</strong> 커밋 <code>fc85788b</code>의 EVM 참조 구현을 살폈다.</p>
            <p><strong>한계</strong> 모든 체인의 실행 코드가 이 커밋과 같다고 볼 수 없다. 관리 키와 계약 변경, 운영 정책에 따른 위험도 따로 평가해야 한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="cctp-burn-mint" className="space-y-6 scroll-mt-20">
        <p className="text-sm font-semibold text-primary">02 · 25 USDC를 다른 체인으로 보내는 과정</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">CCTP는 한 체인에서 소각하고 다른 체인에서 발행한다</h2>
          <CctpDestinationChecksViz />
          <p>이더리움의 25 USDC를 베이스로 옮겨 보자. 출발지의 <code>TokenMessengerV2</code>가 25를 발행 담당 계약으로 보내 소각한다. 목적지 도메인과 수령인, 수량과 수수료 상한, 최소 확정 수준을 담은 메시지를 낸다. 두 체인의 공식 공급량 합은 100에서 75로 줄지만 이 이동으로 준비금이 달라지지는 않는다.</p>
        <p>Circle이 체인 밖에서 운영하는 Iris는 출발지 거래가 정해진 확인 단계에 이르면 메시지에 서명한다. 이 서명(CCTP attestation)의 대상은 특정 소각 메시지다. 회계법인의 준비금 인증(assurance)은 준비금 보고 내용을 다룬다.</p>

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton
            label="출발지 소각과 메시지 생성"
            onClick={() =>
              sidebar.open("cctp-deposit-burn", usdcCodeRefs["cctp-deposit-burn"])
            }
          />
          <CodeViewButton
            label="서명과 도메인, nonce 확인"
            onClick={() =>
              sidebar.open("cctp-validate", usdcCodeRefs["cctp-validate"])
            }
          />
          <CodeViewButton
            label="nonce 사용 처리와 처리 함수 호출"
            onClick={() =>
              sidebar.open("cctp-receive", usdcCodeRefs["cctp-receive"])
            }
          />
          <CodeViewButton
            label="목적지 발행과 수수료 배분"
            onClick={() =>
              sidebar.open(
                "cctp-mint-destination",
                usdcCodeRefs["cctp-mint-destination"],
              )
            }
          />
        </div>

        <p>베이스의 <code>MessageTransmitterV2</code>는 서명과 목적지 도메인, 호출자 제한과 메시지 버전을 확인한다. 메시지 식별값(nonce)도 아직 사용하지 않은 값이어야 한다. 조건을 충족하면 그 값을 사용한 것으로 기록하고 TokenMessenger의 처리 함수를 부른다.</p>
        <p>처리 함수는 메시지 본문의 버전과 만료 여부, 수수료를 확인한다. 통과하면 수령인과 수수료 수령인에게 합계 25를 발행한다. 같은 nonce로 메시지가 다시 도착해도 토큰이 한 번 더 발행되지는 않는다.</p>

        <ExplainedFormula
          question="체인별 공급량 합이 75로 줄어든 순간 나머지 25는 어디에 있을까?"
          idea="확정된 공식 공급량과 목적지에서 아직 발행을 기다리는 소각 메시지를 함께 읽는다."
          formula={String.raw`T=\sum_c S_c+X`}
            mobileFormula={String.raw`T=\sum_c S_c+X`}
          annotatedFormula={String.raw`\begin{aligned}T&=\underbrace{\sum_c S_c}_{\text{공급량 합}}+\underbrace{X}_{\text{소각 후 발행 대기}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`100+0`,
              annotation: ["이동 전 이더리움 100", "CCTP 대기 0", "T=100"],
            },
            {
              expression: String.raw`75+25`,
              annotation: [
                "출발지에서 소각한 뒤 공급량 합 75",
                "서명과 목적지 발행을 기다리는 수량 25",
                "T=100",
              ],
            },
            {
              expression: String.raw`100+0`,
              annotation: [
                "목적지에서 발행한 뒤 이더리움 75+베이스 25",
                "미처리 메시지 수량 0",
                "T=100",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`S_c`,
              name: "공식 공급량",
              description: "체인 c의 공식 USDC 계약에서 확정된 공급량이다.",
            },
            {
              symbol: "X",
              name: "대기 중인 소각 메시지",
              description:
                "출발지의 소각은 확정됐지만 목적지에서 아직 발행하지 못한 수량을 뜻한다.",
            },
            {
              symbol: "T",
              name: "이동 중 추적 합계",
              description: "CCTP 이동 한 건의 양쪽 기록을 맞추는 데 쓴다.",
            },
          ]}
          assumptions={[
            "같은 세대의 공식 USDC를 같은 확정 기준으로 집계한다.",
            "수수료는 0으로 가정한다. 수수료가 있으면 수령인과 수수료 수령인에게 발행한 수량을 더한다.",
            "X는 출발지의 소각과 목적지의 발행을 대조하려고 둔 값이다. 공식 준비금 보고서에는 없는 항목이다.",
            "브리지를 거친 대체 토큰과 지원 대상 밖 토큰은 공식 공급량에서 뺀다.",
          ]}
          interpretation="출발지에서 소각한 직후 공급량은 75다. 미처리 메시지에 적힌 25를 함께 추적하면 이동이 어느 단계에서 멈췄는지 알 수 있다."
        />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["Confirmed 1000", "Fast 후보", "Iris가 확인 단계에서 서명할 수 있는 V2 기준값"],
            ["Finalized 2000", "Standard", "최종 확정을 기다리는 V2 기준값"],
            ["사용된 nonce", "중복 처리 차단", "같은 목적지에서 한 메시지를 두 번 처리하지 않음"],
            ["만료", "다시 서명받는 경로", "만료된 Fast 전송은 출발지 소각을 유지한 채 다시 서명받을 수 있음"],
          ].map(([value, name, detail]) => (
            <article key={value} className="min-w-0 bg-background p-4">
              <p className="font-mono text-xs font-black text-primary">{value}</p>
              <h3 className="mt-2 break-keep text-sm font-black">{name}</h3>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">
                {detail}
              </p>
            </article>
          ))}
        </div>

        <p>Fast 방식은 거래가 더 이른 확인 단계에 있을 때 처리할 수 있다. 연동 서비스는 체인 재구성 가능성과 이용 한도, 수수료와 만료 시점도 관리해야 한다. Standard 방식은 더 오래 기다려 최종 확정 기준에 도달한 뒤 처리한다. 두 방식 모두 목적지에서 실행할 추가 동작과 수령 주소 확인은 연동 서비스의 몫이다.</p>

        <div id="paper-circle-cctp" className="scroll-mt-24">
          <CitationBlock
            source="Circle · CCTP V2 Technical Guide"
            citeKey={4}
            href="https://developers.circle.com/cctp/references/technical-guide"
          >
            <p><strong>질문</strong> 출발지에서 소각한 공식 USDC를 다른 도메인에 어떻게 한 번만 발행할까?</p>
            <p><strong>근거</strong> 메시지 머리말과 소각 본문, Iris의 서명, nonce와 1000/2000 확정 기준을 설명한다. 만료와 수수료, 다시 서명받는 절차도 다룬다.</p>
            <p><strong>전제</strong> CCTP V2가 지원하는 도메인과 계약, 해당 시점의 수수료와 이용 한도, 확정 정책을 기록한다.</p>
            <p><strong>확인 범위</strong> 소각 메시지를 만들어 목적지에서 처리 함수를 부르기까지의 프로토콜을 살핀다.</p>
            <p><strong>한계</strong> 준비금의 지급 능력이나 목적지 앱의 추가 동작이 안전하다고 보장하지 않는다. 지연이나 체인 재구성에 따른 손실도 생길 수 있다.</p>
          </CitationBlock>
        </div>

        <div id="paper-cctp-contracts" className="scroll-mt-24">
          <CitationBlock
            type="code"
            citeKey={5}
            source={`circlefin/evm-cctp-contracts · ${CCTP_COMMIT.slice(0, 8)}`}
            href={`https://github.com/circlefin/evm-cctp-contracts/tree/${CCTP_COMMIT}`}
          >
            <p><strong>질문</strong> 소각과 메시지 확인, 중복 처리 방지, 발행이 실제 EVM 상태를 어떻게 바꾸는지 어디서 볼 수 있을까?</p>
            <p><strong>근거</strong> TokenMessengerV2와 MessageTransmitterV2 코드에 메시지 검증과 nonce 처리, 처리 함수 호출과 수수료 배분이 나온다.</p>
            <p><strong>버전</strong> 커밋 <code>a92a2b4e</code>의 V2 구현을 읽었다.</p>
            <p><strong>한계</strong> EVM을 쓰지 않는 모든 구현과 지금의 배포 주소까지 확인한 것은 아니다. 서명 키 운영이나 연동 앱의 추가 동작은 따로 검토해야 한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="reserve-release" className="space-y-6 scroll-mt-20">
        <p className="text-sm font-semibold text-primary">03 · 준비금과 시장 가격, 권한과 사업 모델</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">준비금과 상환, 체인 간 이동, 관리 권한을 따로 확인하는 법</h2>
          <ShortExplainer spec={SECTION_4} />
          <p>Circle은 준비금 보유 내역을 매주 공개하고 4대 회계법인 중 한 곳의 인증 보고서를 매달 게시한다고 설명한다. 회계법인이 살핀 대상은 특정 기준일의 준비금과 USDC 유통량에 관한 경영진의 보고 내용이다. 모든 거래를 실시간으로 확인하거나 고객별 지급 기한(SLA)과 제3자 거래소 가격을 보장하는 문서는 아니다.</p>

        <div className="not-prose overflow-hidden border border-border">
          <div className="grid grid-cols-[minmax(6.5rem,0.75fr)_minmax(0,1.25fr)_minmax(0,1.25fr)] bg-muted/50 text-xs font-black">
            <div className="p-3">이름</div>
            <div className="p-3">확인하는 것</div>
            <div className="p-3">확인하지 않는 것</div>
          </div>
          {[
            [
              "준비금 인증",
              "기준일의 준비금과 유통 중인 USDC에 관해 경영진이 밝힌 특정 내용",
              "실시간 지급 능력, 모든 보유자의 즉시 상환, 시장 가격",
            ],
            [
              "재무제표 감사",
              "연간 재무제표와 해당 연도의 감사 범위. 신규 상장 유예 기간을 적용한 이 연차보고서에는 내부 통제의 효과에 대한 인증이 없다.",
              "준비금이 매일 움직인 내역의 실시간 공개",
            ],
            [
              "CCTP 서명",
              "특정 소각 메시지와 실제 적용한 확정 수준에 대한 서명",
              "준비 자산, Circle의 재무 전반, 목적지 앱의 안전성",
            ],
          ].map(([name, yes, no]) => (
            <div
              key={name}
              className="grid grid-cols-[minmax(6.5rem,0.75fr)_minmax(0,1.25fr)_minmax(0,1.25fr)] border-t border-border text-xs leading-5"
            >
              <strong className="break-words p-3">{name}</strong>
              <p className="break-keep p-3 text-muted-foreground">{yes}</p>
              <p className="break-keep p-3 text-muted-foreground">{no}</p>
            </div>
          ))}
        </div>

        <p>적격 고객이 1 USDC를 1달러에 발행하거나 상환할 수 있으면 발행 시장의 이 가격이 유통 시장에서 차익을 가늠하는 기준이 된다. 실제 거래소 가격은 매수와 매도에 쓸 유동성, 상환 창구의 운영 여부, 은행과 발행자를 보는 시각에 따라 1달러보다 높거나 낮을 수 있다. 계약의 <code>totalSupply</code>만으로 가격이 목표를 지켰는지 알 수 없는 이유다.</p>

        <h3 className="break-keep text-xl font-bold">
          계약을 바꾸고 거래를 멈출 수 있는 사람은 누구일까?
        </h3>
        <p>EVM 참조 계약에는 발행자(minter)와 발행 권한 관리자인 master minter, 일시 중지 담당자(pauser), 주소 차단 담당자(blacklister), 소유자(owner), 대리 계약 관리자(proxy admin) 등이 있다. 잘못된 발행과 제재 대상 주소, 중대한 오류에 대응하는 역할이다. 토큰 이전을 멈추거나 주소를 차단하고 구현을 바꿀 수 있는 만큼 규제 준수와 함께 검열과 관리 키 유출 위험도 살펴야 한다.</p>

        <h3 className="break-keep text-xl font-bold">
          준비금의 이자는 누구에게 돌아갈까?
        </h3>
        <p>Circle의 2025 회계연도 연차보고서(Form 10-K)에 따르면 준비금 운용 수익은 계속사업 총수익의 96.0%였다. 이 수익을 전부 회사가 갖는 것은 아니다. 코인베이스와 다른 유통사에 주는 비용, 블록체인 거래 비용과 운영비 등이 든다.</p>

        <ExplainedFormula
          question="2025년 공시에서 유통과 거래 등에 쓴 비용을 빼면 얼마가 남을까?"
          idea="매출과 준비금 수익을 더한 금액에서 유통비와 거래비, 기타 비용을 뺀다. 영업비용과 세금은 아직 빼지 않은 단계다."
          formula={String.raw`RLDC=2{,}746.642-1{,}663.651=1{,}082.991\ \text{million USD}`}
            mobileFormula={String.raw`\begin{aligned}\mathrm{RLDC}&=2{,}746.642\\&\quad-1{,}663.651\\&=1{,}082.991\\&\text{(백만 달러)}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{1{,}082.991}_{\text{유통비 등을 뺀 수익}}&=\underbrace{2{,}746.642}_{\text{총수익}}\\&\quad-\underbrace{1{,}663.651}_{\text{유통비·거래비·기타}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`2{,}746.642`,
              annotation: [
                "2025년 매출과 준비금 수익의 합",
                "단위는 백만 달러",
              ],
            },
            {
              expression: String.raw`-1{,}663.651`,
              annotation: [
                "유통비와 거래비, 기타 비용",
                "유통사에 지급한 돈과 체인에서 거래를 실행한 비용을 포함한다.",
              ],
            },
            {
              expression: String.raw`=1{,}082.991`,
              annotation: [
                "공시에서 반올림한 값은 약 1,083백만 달러다.",
                "여기서 영업비용과 세금 등을 더 빼야 순이익을 구할 수 있다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: "RLDC",
              name: "유통비 등을 뺀 수익",
              description: "Circle이 유통비와 거래비, 기타 비용을 차감해 제시하는 지표다. GAAP 순이익과 구분한다.",
            },
            {
              symbol: "reserve income",
              name: "준비 자산에서 얻은 수익",
              description:
                "따로 보관한 준비금의 평균 잔액과 운용 수익률에 따라 달라진다.",
            },
            {
              symbol: "distribution costs",
              name: "유통 파트너 비용",
              description: "USDC의 보유와 유통을 늘리는 제휴사와의 계약에 따라 드는 비용이다.",
            },
          ]}
          assumptions={[
            "2025 회계연도 연차보고서(Form 10-K)의 실적을 백만 달러 단위로 환산했다.",
            "RLDC에서 영업비용과 세금 등을 더 빼야 미국 증권거래위원회(SEC)에 보고하는 GAAP 순이익을 구할 수 있다.",
            "금리나 유통량, 제휴 계약이 바뀌면 결과도 달라진다.",
            "약관상 USDC 보유자에게는 준비금 이자나 이 수익을 받을 권리가 없다.",
          ]}
          interpretation="백만 달러 단위로 2,746.642−1,663.651=1,082.991이다. 반올림하면 10-K에 나온 1,083백만 달러와 맞는다. Circle의 순이익을 알려면 추가 비용도 살펴야 한다."
        />

        <p>같은 10-K는 2025년 말 유통량이 고정된 상태에서 금리가 100bp 하락하는 경우를 계산했다. 향후 12개월간 준비금 수익은 약 756백만 달러, 유통과 거래 비용은 약 369백만 달러 줄어든다는 가정 실험이다. 수요와 유통량, 제휴 계약이 바뀌면 실제 결과도 달라진다.</p>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["준비금 기준 시점", "같은 기준일과 평가 방식", "공급량의 집계일과 다르면 준비금 충당 여부 판단을 보류한다."],
            ["상환", "소각과 은행 지급", "한쪽 기록만 있으면 처리 중으로 둔다."],
            ["CCTP", "소각과 메시지, 발행", "도메인이나 수령인이 다르거나 nonce가 이미 쓰였으면 수령 처리를 거절한다."],
            ["관리 권한과 시장", "역할과 일시 중지, 거래 유동성", "계약이 정상이어도 시장 가격이 1달러인지는 따로 확인한다."],
          ].map(([gate, evidence, fail]) => (
            <article key={gate} className="min-w-0 bg-background p-4">
              <p className="text-xs font-bold text-primary">{gate}</p>
              <h3 className="mt-2 break-keep text-sm font-black">{evidence}</h3>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">
                {fail}
              </p>
            </article>
          ))}
        </div>

        <div id="paper-circle-transparency" className="scroll-mt-24">
          <CitationBlock
            source="Circle · Transparency & Stability"
            citeKey={6}
            href="https://www.circle.com/transparency"
          >
            <p><strong>질문</strong> 발행자는 유통 중인 USDC를 뒷받침하는 준비금의 구성을 얼마나 자주 공개할까?</p>
            <p><strong>근거</strong> 보유 내역과 발행·소각 흐름의 주간 공시, 월간 제3자 인증, Circle Reserve Fund에 관한 발행자 설명을 제공한다.</p>
            <p><strong>전제</strong> Circle의 공시와 연결된 보고서에서 기준일과 확인 범위를 함께 읽는다.</p>
            <p><strong>확인 범위</strong> 준비금 구성과 공시 주기, 1:1 상환에 관한 발행자의 설명을 확인한다.</p>
            <p><strong>한계</strong> 실시간으로 모든 거래를 증명하거나 누구나 직접 상환할 수 있다고 보장하지 않는다. 즉시 지급과 유통 시장의 1달러 체결도 별개다.</p>
          </CitationBlock>
        </div>

        <div id="paper-circle-10k" className="scroll-mt-24">
          <CitationBlock
            source="Circle Internet Group · 2025 Form 10-K"
            citeKey={7}
            href="https://www.sec.gov/Archives/edgar/data/1876042/000187604226000062/crcl-20251231.htm"
          >
            <p><strong>질문</strong> 준비금 운용 수익은 발행자의 수익과 제휴사 비용, 금리 민감도에 어떻게 나타날까? 재무 공시를 기준으로 살펴본다.</p>
            <p><strong>근거</strong> 2025년 준비금 수익과 유통·거래 비용, RLDC와 금리 ±100bp 시나리오를 제시한다.</p>
            <p><strong>전제</strong> 2025 회계연도의 실적과 공시에서 가정한 향후 12개월의 결과를 구분한다.</p>
            <p><strong>확인 범위</strong> 당시 발행자의 수익 구조와 공시된 위험을 읽는 데 쓴다.</p>
            <p><strong>한계</strong> 앞으로의 수익과 금리, USDC 유통량과 주가, 투자 성과를 예측하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={usdcCodeRefs}
        fileTrees={{
          "stablecoin-evm": stablecoinTree,
          "evm-cctp-contracts": cctpTree,
        }}
        projectMetas={{
          "stablecoin-evm": {
            id: "stablecoin-evm",
            label: "Circle stablecoin-evm · fc85788",
            badgeClass: "border-sky-500 bg-sky-500/10 text-sky-700",
          },
          "evm-cctp-contracts": {
            id: "evm-cctp-contracts",
            label: "Circle CCTP V2 · a92a2b4",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </article>
  );
}
