import {springDampingAnimation} from '../physics/spring-magnetic-damping.mjs';

export default {
  kind: 'spring-magnetic-damping',
  render: springDampingAnimation,
  playerModule: 'spring-magnetic-damping-player.mjs',
  playerExport: 'attachSpringDampingPlayer',
};
