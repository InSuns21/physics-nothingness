import {gratingAnimation} from '../physics/grating-screen.mjs';
import {gratingParams} from '../physics/grating-screen.mjs';

export default {
  kind: 'grating-screen',
  render: gratingAnimation,
  playerModule: 'grating-player.mjs',
  playerExport: 'attachGratingPlayer',
  validate(p){
    gratingParams(p.animation.params);
  },
};
