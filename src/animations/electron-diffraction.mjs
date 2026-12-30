import {diffractionAnimation} from '../physics/electron-diffraction.mjs';
import {diffractionParams} from '../physics/electron-diffraction.mjs';

export default {
  kind: 'electron-diffraction',
  render: diffractionAnimation,
  playerModule: 'diffraction-player.mjs',
  playerExport: 'attachDiffractionPlayer',
  validate(p){
    diffractionParams(p.animation.params);
  },
};
