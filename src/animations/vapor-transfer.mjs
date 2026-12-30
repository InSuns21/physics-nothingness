import {vaporAnimation} from '../physics/vapor-transfer.mjs';
import {vaporParams} from '../physics/vapor-transfer.mjs';

export default {
  kind: 'vapor-transfer',
  render: vaporAnimation,
  playerModule: 'vapor-player.mjs',
  playerExport: 'attachVaporPlayer',
  validate(p){
    vaporParams(p.animation.params);
  },
};
