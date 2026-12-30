import {rodAnimation as rodWallAnimation} from '../physics/rod-wall-limit.mjs';

export default {
  kind: 'rod-wall-limit',
  render: rodWallAnimation,
  playerModule: 'rod-wall-limit-player.mjs',
  playerExport: 'attachRodPlayer',
};
