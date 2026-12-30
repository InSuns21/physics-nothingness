import {floatingAnimation} from '../physics/floating-plate.mjs';
import {floatingParams} from '../physics/floating-plate.mjs';

export default {
  kind: 'floating-plate',
  render: floatingAnimation,
  playerModule: 'floating-plate-player.mjs',
  playerExport: 'attachFloatingPlayer',
  validate(p){
    floatingParams(p.animation.params);
  },
};
