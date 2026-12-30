import {gasSpringAnimation} from '../physics/gas-spring.mjs';

export default {
  kind: 'gas-spring',
  render: gasSpringAnimation,
  playerModule: 'gas-spring-player.mjs',
  playerExport: 'attachGasSpringPlayer',
};
