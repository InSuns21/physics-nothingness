import {braggAnimation} from '../physics/bragg-reflection.mjs';
import {braggParams} from '../physics/bragg-reflection.mjs';

export default {
  kind: 'bragg-reflection',
  render: braggAnimation,
  playerModule: 'bragg-reflection-player.mjs',
  playerExport: 'attachBraggPlayer',
  validate(p){
    braggParams(p.animation.params);
  },
};
