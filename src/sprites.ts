import type {SpriteStrip} from './components/Sprite';

// Frames and times of the game: entities/player/settings.py and entities/npc/settings.py.
// The attacks use the average time of their phases.
export const HAZEL_IDLE: SpriteStrip = {src: '/img/hazel/idle.png', frames: 8, frameTime: 0.12, width: 80, height: 64};
export const HAZEL_WALK: SpriteStrip = {src: '/img/hazel/walk.png', frames: 8, frameTime: 0.06, width: 80, height: 64};
export const HAZEL_ATTACK: SpriteStrip = {src: '/img/hazel/attack.png', frames: 8, frameTime: 0.094, width: 96, height: 64};
export const STALKER_IDLE: SpriteStrip = {src: '/img/stalker/idle.png', frames: 4, frameTime: 0.2, width: 80, height: 64};
export const STALKER_RUN: SpriteStrip = {src: '/img/stalker/run.png', frames: 8, frameTime: 0.075, width: 80, height: 64};
export const STALKER_ATTACK: SpriteStrip = {src: '/img/stalker/attack.png', frames: 7, frameTime: 0.136, width: 128, height: 64};
export const SHOOTER_IDLE: SpriteStrip = {src: '/img/shooter/idle.png', frames: 4, frameTime: 0.3, width: 128, height: 80};
export const SHOOTER_ATTACK: SpriteStrip = {src: '/img/shooter/attack.png', frames: 7, frameTime: 0.186, width: 128, height: 80};
