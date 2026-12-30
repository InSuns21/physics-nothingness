import {xrayAnimation} from '../physics/xray-spectrum.mjs';
import {xrayParams} from '../physics/xray-spectrum.mjs';

export default {
  kind: 'xray-spectrum',
  render: xrayAnimation,
  playerModule: 'xray-player.mjs',
  playerExport: 'attachXrayPlayer',
  validate(p){
    xrayParams(p.animation.params);
  },
};
