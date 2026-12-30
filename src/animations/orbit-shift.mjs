import {orbitAnimation} from '../physics/orbit-shift.mjs';

export default {
  kind: 'orbit-shift',
  render: orbitAnimation,
  playerModule: 'orbit-player.mjs',
  playerExport: 'attachOrbitPlayer',
};
