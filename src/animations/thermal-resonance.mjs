import {resonanceAnimation} from '../physics/thermal-resonance.mjs';

export default {
  kind: 'thermal-resonance',
  render: resonanceAnimation,
  playerModule: 'thermal-resonance-player.mjs',
  playerExport: 'attachResonancePlayer',
};
