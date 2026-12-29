import type { CodeRef } from "@/components/code/types";

export const officialUniswapV3CodeRefs: Record<string, CodeRef> = {
  "v3-swap-loop": {
    path: "contracts/UniswapV3Pool.sol",
    lang: "solidity",
    highlight: [1, 40],
    desc: "v3-core v1.0.0 커밋 e3589b1에서 다음 유동성 경계를 찾고 한 구간을 계산한 뒤 유동성을 바꾸는 교환 반복문이다.",
    code: `while (state.amountSpecifiedRemaining != 0 && state.sqrtPriceX96 != sqrtPriceLimitX96) {
    StepComputations memory step;
    step.sqrtPriceStartX96 = state.sqrtPriceX96;

    (step.tickNext, step.initialized) = tickBitmap.nextInitializedTickWithinOneWord(
        state.tick,
        tickSpacing,
        zeroForOne
    );
    step.sqrtPriceNextX96 = TickMath.getSqrtRatioAtTick(step.tickNext);

    (state.sqrtPriceX96, step.amountIn, step.amountOut, step.feeAmount) =
        SwapMath.computeSwapStep(
            state.sqrtPriceX96,
            (zeroForOne
                ? step.sqrtPriceNextX96 < sqrtPriceLimitX96
                : step.sqrtPriceNextX96 > sqrtPriceLimitX96)
                    ? sqrtPriceLimitX96
                    : step.sqrtPriceNextX96,
            state.liquidity,
            state.amountSpecifiedRemaining,
            fee
        );

    if (exactInput) {
        state.amountSpecifiedRemaining -= (step.amountIn + step.feeAmount).toInt256();
        state.amountCalculated = state.amountCalculated.sub(step.amountOut.toInt256());
    } else {
        state.amountSpecifiedRemaining += step.amountOut.toInt256();
        state.amountCalculated = state.amountCalculated.add((step.amountIn + step.feeAmount).toInt256());
    }

    if (state.sqrtPriceX96 == step.sqrtPriceNextX96 && step.initialized) {
        int128 liquidityNet = ticks.cross(/* current accumulators */);
        if (zeroForOne) liquidityNet = -liquidityNet;
        state.liquidity = LiquidityMath.addDelta(state.liquidity, liquidityNet);
    }
}`,
    annotations: [
      { lines: [1, 9], color: "sky", note: "입력이 남고 가격 한도에 닿지 않았다면 비트맵에서 진행 방향의 다음 경계를 찾는다." },
      { lines: [10, 24], color: "emerald", note: "다음 눈금과 사용자가 정한 가격 한도 중 먼저 닿는 곳을 목표로 한 단계만 계산한다." },
      { lines: [26, 32], color: "amber", note: "입력을 고정할 때와 출력을 고정할 때는 남은 양의 부호와 누적 방식이 다르다." },
      { lines: [34, 39], color: "violet", note: "유동성 경계에 실제로 닿으면 진행 방향에 맞게 liquidityNet을 반영한다." },
    ],
  },
  "v3-compute-step": {
    path: "contracts/libraries/SwapMath.sol",
    lang: "solidity",
    highlight: [1, 39],
    desc: "같은 커밋에서 입력을 고정했을 때 수수료를 뺀 양으로 목표 도달 여부와 다음 제곱근 가격을 계산한다.",
    code: `bool zeroForOne = sqrtRatioCurrentX96 >= sqrtRatioTargetX96;
bool exactIn = amountRemaining >= 0;

if (exactIn) {
    uint256 amountRemainingLessFee =
        FullMath.mulDiv(uint256(amountRemaining), 1e6 - feePips, 1e6);
    amountIn = zeroForOne
        ? SqrtPriceMath.getAmount0Delta(
            sqrtRatioTargetX96, sqrtRatioCurrentX96, liquidity, true
        )
        : SqrtPriceMath.getAmount1Delta(
            sqrtRatioCurrentX96, sqrtRatioTargetX96, liquidity, true
        );
    if (amountRemainingLessFee >= amountIn) {
        sqrtRatioNextX96 = sqrtRatioTargetX96;
    } else {
        sqrtRatioNextX96 = SqrtPriceMath.getNextSqrtPriceFromInput(
            sqrtRatioCurrentX96,
            liquidity,
            amountRemainingLessFee,
            zeroForOne
        );
    }
}

bool max = sqrtRatioTargetX96 == sqrtRatioNextX96;
// amountIn and amountOut are recomputed here with direction-specific rounding.

if (exactIn && sqrtRatioNextX96 != sqrtRatioTargetX96) {
    feeAmount = uint256(amountRemaining) - amountIn;
} else {
    feeAmount = FullMath.mulDivRoundingUp(amountIn, feePips, 1e6 - feePips);
}`,
    annotations: [
      { lines: [1, 6], color: "sky", note: "feePips는 백만분율이다. 입력을 고정한 경우 먼저 수수료를 뺀 순입력을 구한다." },
      { lines: [7, 22], color: "emerald", note: "순입력이 충분하면 목표에 닿고 부족하면 입력이 소진되는 중간 제곱근 가격에서 멈춘다." },
      { lines: [25, 32], color: "amber", note: "입력을 고정했는데 목표에 못 닿으면 남은 최대 입력과 실제 amountIn의 차이가 수수료다." },
    ],
  },
  "v3-tick-cross": {
    path: "contracts/libraries/Tick.sol",
    lang: "solidity",
    highlight: [1, 19],
    desc: "같은 커밋에서 유동성 경계를 넘을 때 바깥쪽 누적값을 전환하고 liquidityNet을 반환한다.",
    code: `function cross(
    mapping(int24 => Tick.Info) storage self,
    int24 tick,
    uint256 feeGrowthGlobal0X128,
    uint256 feeGrowthGlobal1X128,
    uint160 secondsPerLiquidityCumulativeX128,
    int56 tickCumulative,
    uint32 time
) internal returns (int128 liquidityNet) {
    Tick.Info storage info = self[tick];
    info.feeGrowthOutside0X128 =
        feeGrowthGlobal0X128 - info.feeGrowthOutside0X128;
    info.feeGrowthOutside1X128 =
        feeGrowthGlobal1X128 - info.feeGrowthOutside1X128;
    info.secondsPerLiquidityOutsideX128 =
        secondsPerLiquidityCumulativeX128 - info.secondsPerLiquidityOutsideX128;
    info.tickCumulativeOutside = tickCumulative - info.tickCumulativeOutside;
    info.secondsOutside = time - info.secondsOutside;
    liquidityNet = info.liquidityNet;
}`,
    annotations: [
      { lines: [10, 17], color: "violet", note: "전체 누적값에서 기존 바깥쪽 값을 빼서 저장하면 같은 칸에 경계 반대쪽의 누적분이 남는다." },
      { lines: [18, 19], color: "emerald", note: "Pool.swap은 진행 방향에 따라 반환된 liquidityNet의 부호를 정한다." },
    ],
  },
  "v3-position-update": {
    path: "contracts/libraries/Position.sol",
    lang: "solidity",
    highlight: [1, 31],
    desc: "같은 커밋에서 마지막 기록 후 구간 안의 수수료 증가분을 받을 수량(tokensOwed)에 반영하는 코드다.",
    code: `function update(
    Info storage self,
    int128 liquidityDelta,
    uint256 feeGrowthInside0X128,
    uint256 feeGrowthInside1X128
) internal {
    Info memory _self = self;
    uint128 liquidityNext;
    if (liquidityDelta == 0) {
        require(_self.liquidity > 0, 'NP');
        liquidityNext = _self.liquidity;
    } else {
        liquidityNext = LiquidityMath.addDelta(_self.liquidity, liquidityDelta);
    }

    uint128 tokensOwed0 = uint128(FullMath.mulDiv(
        feeGrowthInside0X128 - _self.feeGrowthInside0LastX128,
        _self.liquidity,
        FixedPoint128.Q128
    ));
    uint128 tokensOwed1 = uint128(FullMath.mulDiv(
        feeGrowthInside1X128 - _self.feeGrowthInside1LastX128,
        _self.liquidity,
        FixedPoint128.Q128
    ));

    if (liquidityDelta != 0) self.liquidity = liquidityNext;
    self.feeGrowthInside0LastX128 = feeGrowthInside0X128;
    self.feeGrowthInside1LastX128 = feeGrowthInside1X128;
    if (tokensOwed0 > 0 || tokensOwed1 > 0) {
        self.tokensOwed0 += tokensOwed0;
        self.tokensOwed1 += tokensOwed1;
    }
}`,
    annotations: [
      { lines: [7, 14], color: "sky", note: "유동성 변화가 0인 갱신(poke)도 기존 포지션이 있어야 한다. 이때 현재 유동성을 유지한다." },
      { lines: [16, 24], color: "emerald", note: "직전 기록 이후의 구간 안 증가분에 기존 유동성을 곱하고 Q128 배율로 나눈다." },
      { lines: [26, 31], color: "amber", note: "새 기록을 저장한 뒤 계산한 양만 tokensOwed에 더한다. 교환할 때 NFT에 자동으로 보내지 않는다." },
    ],
  },
  "v3-callback-settlement": {
    path: "contracts/UniswapV3Pool.sol",
    lang: "solidity",
    highlight: [1, 17],
    desc: "같은 커밋에서 출력을 먼저 보낸 뒤 콜백으로 입력 잔액이 실제로 늘었는지 확인하는 정산 코드다.",
    code: `if (zeroForOne) {
    if (amount1 < 0) {
        TransferHelper.safeTransfer(token1, recipient, uint256(-amount1));
    }
    uint256 balance0Before = balance0();
    IUniswapV3SwapCallback(msg.sender).uniswapV3SwapCallback(amount0, amount1, data);
    require(balance0Before.add(uint256(amount0)) <= balance0(), 'IIA');
} else {
    if (amount0 < 0) {
        TransferHelper.safeTransfer(token0, recipient, uint256(-amount0));
    }
    uint256 balance1Before = balance1();
    IUniswapV3SwapCallback(msg.sender).uniswapV3SwapCallback(amount0, amount1, data);
    require(balance1Before.add(uint256(amount1)) <= balance1(), 'IIA');
}

emit Swap(msg.sender, recipient, amount0, amount1, state.sqrtPriceX96, state.liquidity, state.tick);`,
    annotations: [
      { lines: [1, 7], color: "sky", note: "token0→token1 방향이면 token1을 먼저 보내고 콜백 뒤 token0 잔액을 확인한다." },
      { lines: [8, 14], color: "emerald", note: "반대 방향에서는 token0을 먼저 보낸 뒤 token1 잔액의 증가분을 확인한다." },
      { lines: [15, 17], color: "rose", note: "입력이 부족하면 IIA 오류로 호출 전체가 취소된다. 이 호출에서 바꾼 가격과 수수료도 원래대로 돌아간다." },
    ],
  },
};
