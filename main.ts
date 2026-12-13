// Pump.fun Paper Sprint entry: a launch sniper with pyramid adds.
//
// The strategy lives in strategy.ts; this file only wires it to the harness. It runs on
// Node 22.18 or later (the grader runs Node 22.23.4), which runs TypeScript as-is: no build
// step, no dependencies, no network. The bot reads the hello, batch and done lines the
// agent-fun/replay/v2 harness sends on stdin and answers one reply per batch on stdout.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
