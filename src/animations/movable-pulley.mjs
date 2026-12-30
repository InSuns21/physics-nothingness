import {pulleyAnimation} from '../physics/movable-pulley.mjs';
import {pulleyParams} from '../physics/movable-pulley.mjs';

export default {
  kind: 'movable-pulley',
  render: pulleyAnimation,
  playerModule: 'movable-pulley-player.mjs',
  playerExport: 'attachPulleyPlayer',
  validate(p){
    pulleyParams(p.animation.params);
  },
};
