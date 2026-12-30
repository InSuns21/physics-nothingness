import {beatAnimation} from '../physics/reflection-beat.mjs';
import {reflectionBeat} from '../physics/reflection-beat.mjs';

export default {
  kind: 'reflection-beat',
  render: beatAnimation,
  playerModule: 'beat-player.mjs',
  playerExport: 'attachBeatPlayer',
  validate(p){
    {const {f,c,u}=p.animation.params;if(!(c>0&&u>0&&u/c<=0.1))throw Error('beat params');reflectionBeat(f,u/c);}
  },
};
