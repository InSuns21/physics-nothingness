import {wireAnimation} from '../physics/parallel-wire-field.mjs';

export default {
  kind: 'parallel-wire-field',
  render: wireAnimation,
  playerModule: 'parallel-wire-field-player.mjs',
  playerExport: 'attachWirePlayer',
};
