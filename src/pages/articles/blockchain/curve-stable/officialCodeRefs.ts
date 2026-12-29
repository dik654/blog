import type { CodeRef } from "@/components/code/types";

export const officialCurveStableCodeRefs: Record<string, CodeRef> = {
  "curve-fixture": {
    path: "tests/fixtures/constants.py · tests/fixtures/pools.py · tests/pools/exchange/test_exchange.py",
    lang: "python",
    highlight: [1, 30],
    desc: "StableSwap-NG 커밋 2abe778f의 일반 토큰 공식 테스트에서 풀을 만들고 토큰 1,000개를 교환하는 조건이다. 관련 부분을 발췌하고 한국어 설명을 덧붙였다.",
    code: `# 각 토큰은 처음에 3,000,000개를 준비한다.
INITIAL_AMOUNT = 3_000_000

# 기본 풀에는 절반인 1,500,000개씩 넣는다.
deposit_basic_amounts = [
    INITIAL_AMOUNT * 10**decimals[i] // 2
    for i in range(2)
]

# 일반 토큰 풀에서 사용자에게 보이는 A와 기본 수수료다.
A = 2000
fee = 1_000_000          # 분모가 1e10일 때 0.01%
offpeg_fee_multiplier = 20_000_000_000

def test_min_dy(...):
    # Bob은 토큰 i를 1,000개 보낸다.
    amount = 1_000 * 10 ** decimals[sending]

    # 먼저 현재 상태에서 예상 출력을 읽는다.
    min_dy = swap.get_dy(sending, receiving, amount)

    # 교환 뒤 Bob이 받은 토큰 j의 증가량과 비교한다.
    swap.exchange(sending, receiving, amount, 0, sender=bob)
    receiving_token_diff = final_receiving - initial_receiving

    # 일반 토큰에서 견적과 실제 출력의 차이는 1 wei 이하여야 한다.
    assert abs(receiving_token_diff - min_dy) <= 1`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "공식 테스트에서 두 자산은 각각 1,500,000개로 시작한다." },
      { lines: [9, 12], color: "amber", note: "A=2000과 수수료율 0.01%는 이 테스트의 값이다. 모든 Curve 풀이 같은 설정을 쓰지는 않는다." },
      { lines: [14, 27], color: "emerald", note: "같은 테스트에서 get_dy의 견적과 실제 교환 결과를 대조한다." },
    ],
  },
  "curve-normalize": {
    path: "contracts/main/CurveStableSwapNG.vy · _stored_rates / _xp_mem",
    lang: "python",
    highlight: [1, 31],
    desc: "같은 커밋에서 소수 자릿수와 오라클, ERC-4626 환산율을 반영해 공통 배율 1e18의 잔액 xp를 만드는 코드다.",
    code: `@view
@internal
def _stored_rates() -> DynArray[uint256, MAX_COINS]:
    # 배포할 때 정한 소수 자릿수 보정값에서 시작한다.
    rates: DynArray[uint256, MAX_COINS] = rate_multipliers

    for i in range(N_COINS_128, bound=MAX_COINS_128):
        if asset_types[i] == 1 and not rate_oracles[i] == 0:
            # 오라클 연동 토큰은 현재 배율 1e18의 환산율을 읽는다.
            oracle_response: Bytes[32] = raw_call(
                convert(rate_oracles[i] % 2**160, address),
                _abi_encode(rate_oracles[i] & ORACLE_BIT_MASK),
                max_outsize=32,
                is_static_call=True,
            )
            assert len(oracle_response) == 32
            fetched_rate: uint256 = convert(oracle_response, uint256)
            rates[i] = unsafe_div(rates[i] * fetched_rate, PRECISION)

        elif asset_types[i] == 3:
            # ERC-4626 토큰은 convertToAssets의 결과도 환산율에 반영한다.
            rates[i] = unsafe_div(
                rates[i] * ERC4626(coins[i]).convertToAssets(call_amount[i]) * scale_factor[i],
                PRECISION
            )
    return rates

@pure
@internal
def _xp_mem(_rates, _balances):
    result = []
    for i in range(N_COINS_128, bound=MAX_COINS_128):
        # Curve는 잔액을 같은 단위로 바꾼 xp를 계산에 쓴다.
        result.append(unsafe_div(_rates[i] * _balances[i], PRECISION))
    return result`,
    annotations: [
      { lines: [1, 18], color: "sky", note: "토큰 유형에 따라 환산율의 출처가 다르다. 최소 단위 1개가 나타내는 가치도 다를 수 있다." },
      { lines: [20, 24], color: "amber", note: "ERC-4626 지분 토큰에는 기초 자산으로 바꾼 값을 쓴다." },
      { lines: [27, 33], color: "emerald", note: "불변량 식의 xᵢ는 rate×balance/1e18로 단위를 맞춘 xp다." },
    ],
  },
  "curve-exchange": {
    path: "contracts/main/CurveStableSwapNG.vy · _exchange",
    lang: "python",
    highlight: [1, 30],
    desc: "같은 커밋에서 입금량을 확인한 뒤 환산율과 잔액, A로 출력량을 계산한다. min_dy 조건을 충족해야 토큰을 보낸다.",
    code: `@internal
def _exchange(sender, i, j, _dx, _min_dy, receiver, expect_optimistic_transfer):
    # 같은 토큰끼리 바꾸거나 0개를 교환하는 요청은 거절한다.
    assert i != j
    assert _dx > 0

    # 현재 환산율과 LP에게 귀속되는 잔액을 같은 거래에서 읽는다.
    rates = self._stored_rates()
    old_balances = self._balances()
    xp = self._xp_mem(rates, old_balances)

    # 풀이 실제로 받은 양을 dx로 쓴다.
    dx = self._transfer_in(i, _dx, sender, expect_optimistic_transfer)

    # 입력 토큰을 공통 단위로 더한 뒤 불변량을 구한다.
    x = xp[i] + unsafe_div(dx * rates[i], PRECISION)
    dy = self.__exchange(x, xp, rates, i, j)

    # 최저 수령량에 못 미치면 출력 전송 전에 거래를 취소한다.
    assert dy >= _min_dy, "Exchange resulted in fewer coins than expected"

    # 검사를 통과한 실제 dy만 수신자에게 보낸다.
    self._transfer_out(j, dy, receiver)
    log TokenExchange(msg.sender, i, dx, j, dy)
    return dy`,
    annotations: [
      { lines: [1, 10], color: "sky", note: "실행 시점에 읽은 환산율과 잔액이 계산의 출발점이다. 견적 시점과 다를 수 있다." },
      { lines: [12, 17], color: "emerald", note: "입금 후 실제로 받은 dx의 단위를 맞춰 새 x를 구한다." },
      { lines: [19, 25], color: "rose", note: "min_dy 조건을 충족하지 못하면 출력 전송을 중단하고 입력 전송과 계산 결과도 되돌린다." },
    ],
  },
  "curve-invariant": {
    path: "contracts/main/CurveStableSwapNG.vy · get_D / get_y",
    lang: "python",
    highlight: [1, 44],
    desc: "같은 커밋에서 현재 xp로 D를 구하고 입금 뒤 같은 D를 만족하는 출력 잔액 y를 최대 255번의 정수 계산으로 찾는다.",
    code: `@pure
@internal
def get_D(_xp, _amp):
    # 잔액이 1,500,000과 1,500,000이면 D의 첫 추정값은 합계 3,000,000이다.
    S = sum(_xp)
    if S == 0:
        return 0
    D = S
    Ann = _amp * N_COINS

    for _i in range(255):
        D_P = D
        for x in _xp:
            D_P = D_P * D / x
        D_P /= pow_mod256(N_COINS, N_COINS)
        Dprev = D
        D = (
            (Ann * S / A_PRECISION + D_P * N_COINS) * D
            / ((Ann - A_PRECISION) * D / A_PRECISION + (N_COINS + 1) * D_P)
        )
        # 차이가 1 wei 이하면 현재 D를 쓴다.
        if abs(D - Dprev) <= 1:
            return D
    raise

@pure
@internal
def get_y(i, j, x, xp, _amp, D):
    # j를 제외한 잔액과 새 x로 y의 이차식 계수를 구한다.
    S_ = 0
    c = D
    Ann = _amp * N_COINS
    for _i in range(N_COINS):
        if _i == i:
            _x = x
        elif _i != j:
            _x = xp[_i]
        else:
            continue
        S_ += _x
        c = c * D / (_x * N_COINS)
    c = c * D * A_PRECISION / (Ann * N_COINS)
    b = S_ + D * A_PRECISION / Ann

    # 같은 D를 만족하는 잔액 y를 정수 계산으로 반복해 구한다.
    y = D
    for _i in range(255):
        y_prev = y
        y = (y * y + c) / (2 * y + b - D)
        if abs(y - y_prev) <= 1:
            return y
    raise`,
    annotations: [
      { lines: [1, 21], color: "sky", note: "get_D는 단위를 맞춘 현재 잔액과 A로 D를 구한다. 직전 값과 차이가 1 wei 이하면 수렴으로 본다." },
      { lines: [23, 38], color: "amber", note: "get_y는 새 x를 넣고 D를 고정해 출력 자산의 남은 잔액 y를 구한다." },
      { lines: [40, 47], color: "emerald", note: "정수 나눗셈과 반복 횟수 상한도 코드에서 정한 동작의 일부다." },
    ],
  },
  "curve-output": {
    path: "contracts/main/CurveStableSwapNG.vy · __exchange",
    lang: "python",
    highlight: [1, 27],
    desc: "같은 커밋에서 y를 구한 뒤 1 wei를 빼고 동적 수수료와 출력 토큰의 환산율을 적용해 실수령량 dy를 구한다.",
    code: `@internal
def __exchange(x, _xp, rates, i, j):
    # 조정 중이면 현재 block.timestamp에 해당하는 A를 읽는다.
    amp = self._A()
    D = self.get_D(_xp, amp)
    y = self.get_y(i, j, x, _xp, amp, D)

    # 풀이 반올림 오차로 더 내지 않도록 1 wei를 뺀다.
    dy = _xp[j] - y - 1

    # 두 자산의 평균 xp가 벌어질수록 설정에 따라 수수료가 커질 수 있다.
    dy_fee = unsafe_div(
        dy * self._dynamic_fee(
            unsafe_div(_xp[i] + x, 2),
            unsafe_div(_xp[j] + y, 2),
            self.fee
        ),
        FEE_DENOMINATOR
    )

    # 수수료를 뺀 뒤 토큰 j의 실제 단위로 되돌린다.
    dy = (dy - dy_fee) * PRECISION / rates[j]

    # 관리자 몫은 출력 자산 장부에 따로 누적한다.
    self.admin_balances[j] += unsafe_div(
        unsafe_div(dy_fee * admin_fee, FEE_DENOMINATOR) * PRECISION,
        rates[j]
    )
    return dy`,
    annotations: [
      { lines: [1, 6], color: "sky", note: "같은 실행에서 읽은 상태로 A와 D, y를 구한다." },
      { lines: [8, 18], color: "amber", note: "수수료를 빼기 전 수량에서 반올림 오차에 대비해 1 wei를 뺀 뒤 동적 수수료를 적용한다." },
      { lines: [20, 27], color: "emerald", note: "마지막에 토큰 j의 단위로 바꾼 수량으로 min_dy를 검사하고 실제 전송을 처리한다." },
    ],
  },
  "curve-ramp-a": {
    path: "contracts/main/CurveStableSwapNG.vy · _A",
    lang: "python",
    highlight: [1, 18],
    desc: "같은 커밋에서 A를 조정하는 동안에는 현재 block.timestamp에 맞춰 시작값과 목표값 사이를 선형 보간한다.",
    code: `@view
@internal
def _A() -> uint256:
    t1 = self.future_A_time
    A1 = self.future_A

    if block.timestamp < t1:
        A0 = self.initial_A
        t0 = self.initial_A_time

        # 목표 A가 더 크면 경과 시간에 맞춰 올린다.
        if A1 > A0:
            return A0 + (A1 - A0) * (block.timestamp - t0) / (t1 - t0)

        # 목표 A가 더 작으면 같은 방식으로 내린다.
        return A0 - (A0 - A1) * (block.timestamp - t0) / (t1 - t0)

    # 조정이 끝났거나 설정되지 않았으면 목표값을 쓴다.
    return A1`,
    annotations: [
      { lines: [1, 8], color: "sky", note: "조정 기간에 견적 시각과 실행 시각이 다르면 A도 달라질 수 있다." },
      { lines: [10, 18], color: "amber", note: "A는 조정 일정에 따라 시간과 함께 달라질 수 있는 값이다." },
    ],
  },
};
