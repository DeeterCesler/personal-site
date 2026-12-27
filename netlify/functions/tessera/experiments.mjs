// Copied here by game/deploy.mjs in the combat-latin project. Change it there.
// Tests that are running now. The registry with the reasons is in EXPERIMENTS.md.
// The first arm is always the control. Bots and people who are not counted get the control.
export const EXPERIMENTS = [{ key: 'first_screen', arms: ['title', 'battle'], on: true }];
export const EVENTS = ['open', 'battle_start', 'battle_won', 'battle_lost', 'time', 'night_over', 'gift', 'recruit', 'share', 'orders_open', 'error'];
