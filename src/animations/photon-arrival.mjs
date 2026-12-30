import {photonArrivalAnimation} from '../physics/photon-arrival.mjs';

export default {
  kind: 'photon-arrival',
  render: photonArrivalAnimation,
  playerModule: 'photon-arrival-player.mjs',
  playerExport: 'attachPhotonArrivalPlayer',
};
