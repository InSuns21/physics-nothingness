import {steppedAnimation} from '../physics/stepped-float.mjs';

export default {
  kind: 'stepped-float',
  render: steppedAnimation,
  playerModule: 'stepped-float-player.mjs',
  playerExport: 'attachSteppedFloatPlayer',
};
