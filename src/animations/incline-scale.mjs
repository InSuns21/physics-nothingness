import {inclineScaleAnimation} from '../physics/incline-scale.mjs';
import {inclineScaleParams} from '../physics/incline-scale.mjs';

export default {
  kind: 'incline-scale',
  render: inclineScaleAnimation,
  playerModule: 'incline-scale-player.mjs',
  playerExport: 'attachInclineScalePlayer',
  validate(p){
    inclineScaleParams(p.animation.params);
  },
};
