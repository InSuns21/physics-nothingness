import {massiveAnimation} from '../physics/massive-spring.mjs';
import {massiveParams} from '../physics/massive-spring.mjs';

export default {
  kind: 'massive-spring',
  render: massiveAnimation,
  playerModule: 'massive-spring-player.mjs',
  playerExport: 'attachMassivePlayer',
  validate(p){
    {for(const M of p.animation.params.masses)massiveParams(p.animation.params,M);}
  },
};
