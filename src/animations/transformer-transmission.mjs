import {transmissionAnimation} from '../physics/transformer-transmission.mjs';
import {transmissionParams} from '../physics/transformer-transmission.mjs';

export default {
  kind: 'transformer-transmission',
  render: transmissionAnimation,
  playerModule: 'transformer-transmission-player.mjs',
  playerExport: 'attachTransmissionPlayer',
  validate(p){
    transmissionParams(p.animation.params);
  },
};
