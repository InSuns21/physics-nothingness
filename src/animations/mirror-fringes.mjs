import {mirrorAnimation} from '../physics/mirror-fringes.mjs';
import {mirrorParams} from '../physics/mirror-fringes.mjs';

export default {
  kind: 'mirror-fringes',
  render: mirrorAnimation,
  playerModule: 'mirror-player.mjs',
  playerExport: 'attachMirrorPlayer',
  validate(p){
    mirrorParams(p.animation.params);
  },
};
