import {katankotonAnimation} from '../physics/katankoton.mjs';

export default {
  kind: 'katankoton',
  render: katankotonAnimation,
  playerModule: 'katankoton-player.mjs',
  playerExport: 'attachKatankotonPlayer',
};
