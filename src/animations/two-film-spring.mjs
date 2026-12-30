import {filmAnimation,filmParams} from '../physics/two-film-spring.mjs';
export default {kind:'two-film-spring',render:filmAnimation,playerModule:'two-film-spring-player.mjs',playerExport:'attachTwoFilmPlayer',validate(p){filmParams(p.animation.params);}};
