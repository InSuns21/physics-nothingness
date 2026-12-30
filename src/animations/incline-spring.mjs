import {inclineAnimation} from '../physics/incline-spring.mjs';
import {inclineParams} from '../physics/incline-spring.mjs';

export default {
  kind: 'incline-spring',
  render: inclineAnimation,
  playerModule: 'incline-spring-player.mjs',
  playerExport: 'attachInclinePlayer',
  validate(p){
    inclineParams(p.animation.params);
  },
};
