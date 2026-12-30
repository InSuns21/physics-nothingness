import {contactAnimation,contactParams} from '../physics/contact-thermal-resistance.mjs';
export default {kind:'contact-thermal-resistance',render:contactAnimation,playerModule:'contact-thermal-resistance-player.mjs',playerExport:'attachContactThermalPlayer',validate(p){contactParams(p.animation.params);}};
