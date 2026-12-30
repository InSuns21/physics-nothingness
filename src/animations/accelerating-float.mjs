import {floatAnimation} from '../physics/accelerating-float.mjs';
import {floatParams} from '../physics/accelerating-float.mjs';

export default {
  kind: 'accelerating-float',
  render: floatAnimation,
  playerModule: 'accelerating-float-player.mjs',
  playerExport: 'attachFloatPlayer',
  validate(p){
    floatParams(p.animation.params);
  },
};
