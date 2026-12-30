import {comptonAnimation} from '../physics/compton-scattering.mjs';
import {comptonState} from '../physics/compton-scattering.mjs';

export default {
  kind: 'compton-scattering',
  render: comptonAnimation,
  playerModule: 'compton-scattering-player.mjs',
  playerExport: 'attachComptonPlayer',
  validate(p){
    comptonState(p.animation.params,90,0);
  },
};
