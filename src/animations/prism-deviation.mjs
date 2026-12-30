import {prismAnimation} from '../physics/prism-deviation.mjs';
import {prismParams} from '../physics/prism-deviation.mjs';

export default {
  kind: 'prism-deviation',
  render: prismAnimation,
  playerModule: 'prism-player.mjs',
  playerExport: 'attachPrismPlayer',
  validate(p){
    prismParams(p.animation.params);
  },
};
