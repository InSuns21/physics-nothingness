import {modeAnimation} from '../physics/string-modes.mjs';
import {modeParams} from '../physics/string-modes.mjs';

export default {
  kind: 'string-modes',
  render: modeAnimation,
  playerModule: 'string-modes-player.mjs',
  playerExport: 'attachModePlayer',
  validate(p){
    modeParams(p.animation.params);
  },
};
