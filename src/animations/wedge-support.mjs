import {wedgeAnimation as wedgeSupportAnimation} from '../physics/wedge-support.mjs';
import {wedgeState} from '../physics/wedge-support.mjs';

export default {
  kind: 'wedge-support',
  render: wedgeSupportAnimation,
  playerModule: 'wedge-support-player.mjs',
  playerExport: 'attachWedgePlayer',
  validate(p){
    wedgeState(p.animation.params,0);
  },
};
