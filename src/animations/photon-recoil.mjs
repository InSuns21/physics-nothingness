import {photonRecoilAnimation} from '../physics/photon-recoil.mjs';

export default {
  kind: 'photon-recoil',
  render: photonRecoilAnimation,
  playerModule: 'photon-recoil-player.mjs',
  playerExport: 'attachPhotonRecoilPlayer',
};
