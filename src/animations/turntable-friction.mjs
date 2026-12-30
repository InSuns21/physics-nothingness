import {turntableAnimation} from '../physics/mec-012.mjs';
import {turntableParams} from '../physics/mec-012.mjs';

export default {
  kind: 'turntable-friction',
  render: turntableAnimation,
  playerModule: 'turntable-player.mjs',
  playerExport: 'attachTurntablePlayer',
  validate(p){
    turntableParams(p.animation.params);
  },
};
