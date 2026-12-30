import {dielectricAnimation} from '../physics/dielectric-configurations.mjs';
import {dielectricParams} from '../physics/dielectric-configurations.mjs';

export default {
  kind: 'dielectric-configurations',
  render: dielectricAnimation,
  playerModule: 'dielectric-player.mjs',
  playerExport: 'attachDielectricPlayer',
  validate(p){
    dielectricParams(p.animation.params);
  },
};
