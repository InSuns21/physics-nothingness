import {springDropAnimation} from '../physics/spring-drop.mjs';

export default {
  kind: 'spring-drop',
  render: springDropAnimation,
  playerModule: 'spring-drop-player.mjs',
  playerExport: 'attachSpringDropPlayer',
};
