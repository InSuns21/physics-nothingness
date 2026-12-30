import {latitudeAnimation} from '../physics/latitude-plumb.mjs';
import {latitudeParams} from '../physics/latitude-plumb.mjs';

export default {
  kind: 'latitude-plumb',
  render: latitudeAnimation,
  playerModule: 'latitude-plumb-player.mjs',
  playerExport: 'attachLatitudePlayer',
  validate(p){
    latitudeParams(p.animation.params);
  },
};
