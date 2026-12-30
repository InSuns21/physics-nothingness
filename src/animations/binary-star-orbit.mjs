import {binaryAnimation} from '../physics/binary-star-orbit.mjs';
import {binaryParams} from '../physics/binary-star-orbit.mjs';

export default {
  kind: 'binary-star-orbit',
  render: binaryAnimation,
  playerModule: 'binary-star-orbit-player.mjs',
  playerExport: 'attachBinaryPlayer',
  validate(p){
    binaryParams(p.animation.params);
  },
};
