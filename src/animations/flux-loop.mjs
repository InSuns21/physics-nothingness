import {loopAnimation} from '../physics/flux-loop.mjs';
import {loopParams} from '../physics/flux-loop.mjs';

export default {
  kind: 'flux-loop',
  render: loopAnimation,
  playerModule: 'loop-player.mjs',
  playerExport: 'attachLoopPlayer',
  validate(p){
    loopParams(p.animation.params);
  },
};
