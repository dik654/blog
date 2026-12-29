import type { CodeRef } from "@/components/code/types";
import token from "./codebase/aave-v3-origin/src/contracts/protocol/libraries/helpers/TokenMath.sol?raw";
import math from "./codebase/aave-v3-origin/src/contracts/protocol/libraries/math/MathUtils.sol?raw";
import rate from "./codebase/aave-v3-origin/src/contracts/misc/DefaultReserveInterestRateStrategyV2.sol?raw";
import generic from "./codebase/aave-v3-origin/src/contracts/protocol/libraries/logic/GenericLogic.sol?raw";
import liquidation from "./codebase/aave-v3-origin/src/contracts/protocol/libraries/logic/LiquidationLogic.sol?raw";
const prefix="aave-v3-origin/src/contracts/";
export const teachCodeRefs:Record<string,CodeRef>={
 supply:{path:prefix+"protocol/libraries/helpers/TokenMath.sol",lang:"solidity",code:token,highlight:[59,71],desc:"Aave Origin cff15de6 · getATokenBalance",annotations:[{lines:[66,70],color:"emerald",note:"공급 단위 1000과 계수 1.05를 ray 배율로 곱한 표시 잔액은 1050이다. 이 버전은 공급 잔액을 내림한다."}]},
 debt:{path:prefix+"protocol/libraries/helpers/TokenMath.sol",lang:"solidity",code:token,highlight:[101,113],desc:"같은 커밋 · getVTokenBalance",annotations:[{lines:[108,112],color:"amber",note:"부채 단위 7000에 계수 1.08을 곱하면 7560이다. 부채를 조회할 때는 올림하므로 공급 잔액과 같은 반올림 함수를 쓰면 안 된다."}]},
 time:{path:prefix+"protocol/libraries/math/MathUtils.sol",lang:"solidity",code:math,highlight:[49,85],desc:"같은 커밋 · calculateCompoundedInterest",annotations:[{lines:[79,83],color:"violet",note:"x는 연율×경과 초/1년을 ray로 나타낸 값이다. 정수 반올림을 제외하면 1+x+x²/2+x³/6이고 x=0.1에서 약 1.105166667이다."}]},
 rate:{path:prefix+"misc/DefaultReserveInterestRateStrategyV2.sol",lang:"solidity",code:rate,highlight:[124,169],desc:"같은 커밋 · calculateInterestRates",annotations:[{lines:[134,146],color:"sky",note:"상태로 관리한 가용 자금 2000과 부채 8000이면 사용률은 80%다. unbacked가 1000이면 공급 측 분모는 11000이다."},{lines:[149,167],color:"emerald",note:"80% 분기에서 차입 이율은 2%+4%=6%이고 공급 이율은 6%×80%×90%=4.32%다. 사용률이 정확히 80%면 else에 해당한다."}]},
 health:{path:prefix+"protocol/libraries/logic/GenericLogic.sol",lang:"solidity",code:generic,highlight:[156,173],desc:"같은 커밋 · account health factor",annotations:[{lines:[156,164],color:"emerald",note:"이때 avgLiquidationThreshold는 담보 가치에 청산 비율을 곱해 합한 값이다. 담보 8000×80%를 부채 7000으로 나누면 약 0.914다. 부채가 0이면 uint 최댓값을 쓴다."}]},
 close:{path:prefix+"protocol/libraries/logic/LiquidationLogic.sol",lang:"solidity",code:liquidation,highlight:[259,282],desc:"같은 커밋 · close-factor selection",annotations:[{lines:[262,268],color:"amber",note:"선택한 담보와 부채가 규모 조건을 충족하고 HF가 0.95를 넘으면 기본 50% 한도를 적용한다. 이 예의 0.914는 이 분기에 들어가지 않는다."},{lines:[280,282],color:"sky",note:"후보 최댓값과 요청한 debtToCover 중 작은 쪽을 고른다. 이어서 가용 담보와 추가 청산 규칙을 적용한다."}]},
};
