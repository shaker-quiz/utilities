import { Quantifier } from './quantifier.js'

export const GameKind = Object.freeze({
  'Classic': 'Classic',
  'Corporate': 'Corporate',
  'Festival': 'Festival',
  'Online': 'Online',
})

export const GameKinds = Object.freeze(Object.values(GameKind))

export const CategoryGameKinds = Object.freeze({
  [Quantifier.Any]: Object.freeze([
    GameKind.Classic,
    GameKind.Corporate,
    GameKind.Festival,
    GameKind.Online,
  ]),
  [GameKind.Classic]: Object.freeze([
    GameKind.Classic,
  ]),
  [GameKind.Corporate]: Object.freeze([
    GameKind.Corporate,
  ]),
  [GameKind.Festival]: Object.freeze([
    GameKind.Festival,
  ]),
  [GameKind.Online]: Object.freeze([
    GameKind.Online,
  ]),
})
