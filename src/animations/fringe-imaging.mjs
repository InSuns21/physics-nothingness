import {imagingAnimation} from '../physics/fringe-imaging.mjs';

export default {
  kind: 'fringe-imaging',
  render: imagingAnimation,
  playerModule: 'imaging-player.mjs',
  playerExport: 'attachImagingPlayer',
};
