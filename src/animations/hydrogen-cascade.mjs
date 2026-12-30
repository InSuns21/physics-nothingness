import {cascadeAnimation} from '../physics/hydrogen-cascade.mjs';
import {cascadeParams} from '../physics/hydrogen-cascade.mjs';

export default {
  kind: 'hydrogen-cascade',
  render: cascadeAnimation,
  playerModule: 'hydrogen-cascade-player.mjs',
  playerExport: 'attachCascadePlayer',
  validate(p){
    cascadeParams(p.animation.params);
  },
};
