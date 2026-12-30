import {layeredAnimation} from '../physics/layered-refraction.mjs';

export default {
  kind: 'layered-refraction',
  render: layeredAnimation,
  playerModule: 'layered-player.mjs',
  playerExport: 'attachLayeredPlayer',
};
