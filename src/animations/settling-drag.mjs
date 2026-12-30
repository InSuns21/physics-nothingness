import {settlingAnimation} from '../physics/settling-drag.mjs';
import {settlingParams} from '../physics/settling-drag.mjs';

export default {
  kind: 'settling-drag',
  render: settlingAnimation,
  playerModule: 'settling-player.mjs',
  playerExport: 'attachSettlingPlayer',
  validate(p){
    settlingParams(p.animation.params);
  },
};
