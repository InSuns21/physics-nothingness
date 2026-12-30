import {rainbowAnimation} from '../physics/rainbow-ray.mjs';
import {rainbowParams} from '../physics/rainbow-ray.mjs';

export default {
  kind: 'rainbow-ray',
  render: rainbowAnimation,
  playerModule: 'rainbow-player.mjs',
  playerExport: 'attachRainbowPlayer',
  validate(p){
    rainbowParams(p.animation.params);
  },
};
