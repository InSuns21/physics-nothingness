import {fieldAnimation} from '../physics/field-cycle-impulse.mjs';

export default {
  kind: 'field-cycle-impulse',
  render: fieldAnimation,
  playerModule: 'field-cycle-impulse-player.mjs',
  playerExport: 'attachFieldPlayer',
};
