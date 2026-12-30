import {layerAnimation} from '../physics/atmosphere-layers.mjs';

export default {
  kind: 'atmosphere-layers',
  render: layerAnimation,
  playerModule: 'atmosphere-layers-player.mjs',
  playerExport: 'attachLayerPlayer',
};
