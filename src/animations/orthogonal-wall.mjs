import {wallAnimation} from '../physics/orthogonal-wall.mjs';
import {wallParams} from '../physics/orthogonal-wall.mjs';

export default {
  kind: 'orthogonal-wall',
  render: wallAnimation,
  playerModule: 'orthogonal-wall-player.mjs',
  playerExport: 'attachWallPlayer',
  validate(p){
    wallParams(p.animation.params);
  },
};
