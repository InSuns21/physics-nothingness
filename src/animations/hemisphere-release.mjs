import {hemisphereAnimation} from '../physics/hemisphere-release.mjs';
import {hemisphereParams} from '../physics/hemisphere-release.mjs';

export default {
  kind: 'hemisphere-release',
  render: hemisphereAnimation,
  playerModule: 'hemisphere-release-player.mjs',
  playerExport: 'attachHemispherePlayer',
  validate(p){
    hemisphereParams(p.animation.params);
  },
};
