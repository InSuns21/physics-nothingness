import {hotAirAnimation} from '../physics/hot-air-support.mjs';
import {hotAirParams} from '../physics/hot-air-support.mjs';

export default {
  kind: 'hot-air-support',
  render: hotAirAnimation,
  playerModule: 'hot-air-support-player.mjs',
  playerExport: 'attachHotAirPlayer',
  validate(p){
    hotAirParams(p.animation.params);
  },
};
