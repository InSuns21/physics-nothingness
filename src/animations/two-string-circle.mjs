import {stringsAnimation} from '../physics/two-string-circle.mjs';
import {stringsParams} from '../physics/two-string-circle.mjs';

export default {
  kind: 'two-string-circle',
  render: stringsAnimation,
  playerModule: 'two-string-circle-player.mjs',
  playerExport: 'attachStringsPlayer',
  validate(p){
    stringsParams(p.animation.params);
  },
};
