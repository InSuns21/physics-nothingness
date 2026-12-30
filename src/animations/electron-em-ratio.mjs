import {ratioAnimation} from '../physics/electron-em-ratio.mjs';
import {ratioParams} from '../physics/electron-em-ratio.mjs';

export default {
  kind: 'electron-em-ratio',
  render: ratioAnimation,
  playerModule: 'electron-em-ratio-player.mjs',
  playerExport: 'attachRatioPlayer',
  validate(p){
    ratioParams(p.animation.params);
  },
};
