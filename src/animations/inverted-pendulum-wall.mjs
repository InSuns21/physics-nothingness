import {pendulumAnimation,pendulumParams} from '../physics/inverted-pendulum-wall.mjs';
export default {kind:'inverted-pendulum-wall',render:pendulumAnimation,playerModule:'inverted-pendulum-wall-player.mjs',playerExport:'attachInvertedPendulumWall',validate(p){pendulumParams(p.animation.params);}};
