import {oilAnimation} from '../physics/oil-drop.mjs';
import {oilParams} from '../physics/oil-drop.mjs';

export default {
  kind: 'oil-drop',
  render: oilAnimation,
  playerModule: 'oil-drop-player.mjs',
  playerExport: 'attachOilPlayer',
  validate(p){
    oilParams(p.animation.params);
  },
};
