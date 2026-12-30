import {depthAnimation} from '../physics/apparent-depth.mjs';
import {depthParams} from '../physics/apparent-depth.mjs';

export default {
  kind: 'apparent-depth',
  render: depthAnimation,
  playerModule: 'apparent-depth-player.mjs',
  playerExport: 'attachDepthPlayer',
  validate(p){
    depthParams(p.animation.params);
  },
};
