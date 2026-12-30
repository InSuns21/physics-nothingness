import {passAnimation} from '../physics/doppler-pass.mjs';

export default {
  kind: 'doppler-pass',
  render: passAnimation,
  playerModule: 'doppler-pass-player.mjs',
  playerExport: 'attachPassPlayer',
};
