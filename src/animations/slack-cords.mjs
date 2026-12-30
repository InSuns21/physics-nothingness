import {slackAnimation} from '../physics/slack-cords.mjs';
import {slackParams} from '../physics/slack-cords.mjs';

export default {
  kind: 'slack-cords',
  render: slackAnimation,
  playerModule: 'slack-cords-player.mjs',
  playerExport: 'attachSlackPlayer',
  validate(p){
    {for(const A of p.animation.params.amplitudes)slackParams(p.animation.params,A);}
  },
};
