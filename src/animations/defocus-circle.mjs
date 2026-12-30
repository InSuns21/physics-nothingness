import {defocusAnimation} from '../physics/defocus-circle.mjs';
import {defocusParams} from '../physics/defocus-circle.mjs';

export default {
  kind: 'defocus-circle',
  render: defocusAnimation,
  playerModule: 'defocus-circle-player.mjs',
  playerExport: 'attachDefocusPlayer',
  validate(p){
    defocusParams(p.animation.params);
  },
};
