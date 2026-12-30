import {bentAnimation} from '../physics/bent-rod.mjs';

export default {
  kind: 'bent-rod',
  render: bentAnimation,
  playerModule: 'bent-rod-player.mjs',
  playerExport: 'attachBentPlayer',
};
