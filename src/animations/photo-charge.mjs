import {photoChargeAnimation} from '../physics/photo-charge.mjs';

export default {
  kind: 'photo-charge',
  render: photoChargeAnimation,
  playerModule: 'photo-charge-player.mjs',
  playerExport: 'attachPhotoChargePlayer',
};
