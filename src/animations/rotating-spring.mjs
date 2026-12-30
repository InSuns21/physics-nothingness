import {rotatingAnimation} from '../physics/rotating-spring.mjs';

export default {
  kind: 'rotating-spring',
  render: rotatingAnimation,
  playerModule: 'rotating-spring-player.mjs',
  playerExport: 'attachRotatingSpringPlayer',
};
