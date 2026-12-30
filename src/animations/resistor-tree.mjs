import {treeAnimation} from '../physics/resistor-tree.mjs';
import {treeParams} from '../physics/resistor-tree.mjs';

export default {
  kind: 'resistor-tree',
  render: treeAnimation,
  playerModule: 'resistor-tree-player.mjs',
  playerExport: 'attachTreePlayer',
  validate(p){
    treeParams(p.animation.params);
  },
};
