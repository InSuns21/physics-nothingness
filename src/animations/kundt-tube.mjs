import {kundtAnimation} from '../physics/kundt-tube.mjs';

export default {
  kind: 'kundt-tube',
  render: kundtAnimation,
  playerModule: 'kundt-tube-player.mjs',
  playerExport: 'attachKundtPlayer',
};
