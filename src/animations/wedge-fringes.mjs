import {wedgeAnimation} from '../physics/wedge-fringes.mjs';
import {wedgeParams} from '../physics/wedge-fringes.mjs';

export default {
  kind: 'wedge-fringes',
  render: wedgeAnimation,
  playerModule: 'wedge-player.mjs',
  playerExport: 'attachWedgePlayer',
  validate(p){
    wedgeParams(p.animation.params);
  },
};
