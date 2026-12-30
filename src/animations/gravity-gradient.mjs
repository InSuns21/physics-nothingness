import {gradientAnimation} from '../physics/mec-013.mjs';
import {gradientParams} from '../physics/mec-013.mjs';

export default {
  kind: 'gravity-gradient',
  render: gradientAnimation,
  playerModule: 'gravity-gradient-player.mjs',
  playerExport: 'attachGradientPlayer',
  validate(p){
    gradientParams(p.animation.params);
  },
};
