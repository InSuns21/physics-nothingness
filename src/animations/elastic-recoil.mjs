import {recoilAnimation} from '../physics/elastic-recoil.mjs';

export default {
  kind: 'elastic-recoil',
  render: recoilAnimation,
  playerModule: 'elastic-recoil-player.mjs',
  playerExport: 'attachRecoilPlayer',
};
