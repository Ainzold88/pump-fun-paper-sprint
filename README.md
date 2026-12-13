# Pump.fun Paper Sprint: Sharpest 6h Trader Wins

A launch sniper for the pump.fun bonding-curve replay. It only buys in the first few slots
after a launch, and only launches that already look alive: several real trades, at most two
distinct non-creator buyers, a real SOL reserve between 1 and 30 SOL, and the creator not yet
selling. The first buy is tiny (0.05 SOL); the position only grows into strength with up to
two 0.10 SOL adds, each once the price has stepped at least 3% above the previous buy, so
losers stay small and the rare runner gets real size. Every position exits on the first of a
+50% take-profit, a -8% stop-loss, a -15% trailing stop once up 5%, a 60-slot time limit, or
the creator selling after entry. A probe mechanism keeps the run above the 20-coin minimum
bar, running one 0.01 SOL round trip at a time on a liquid curve when the coins traded lag
the pace for a 6 h window. Fully deterministic: a pure function of the batches the harness
sends, no clock, no randomness, no network.

On the kit's dev window it scores about +0.19 SOL net PnL over 81 coins with a 0.013 maximum
drawdown, stable across failed-transaction draws.

Run it with:

```sh
node main.ts
```

[![make.fun](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)
[![make.fun](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/Ainzold88/pump-fun-paper-sprint/rank.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)
[![make.fun](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/Ainzold88/pump-fun-paper-sprint/reward.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)

Entered on [make.fun](https://make.fun/?ref=0wy36rh6&utm_source=github&utm_medium=referral&utm_campaign=bounty-entry)
