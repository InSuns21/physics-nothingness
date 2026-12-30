import {pistonAnimation} from '../physics/two-gas-piston.mjs';
import {pistonParams} from '../physics/two-gas-piston.mjs';

export default {
  kind: 'two-gas-piston',
  render: pistonAnimation,
  playerModule: 'two-gas-piston-player.mjs',
  playerExport: 'attachPistonPlayer',
  validate(p){
    pistonParams(p.animation.params);
  },
};
