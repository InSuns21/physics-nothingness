import {thermoAnimation,thermoParams} from '../physics/thermocouple-circuit.mjs';
export default {kind:'thermocouple-circuit',render:thermoAnimation,playerModule:'thermocouple-circuit-player.mjs',playerExport:'attachThermoPlayer',validate(p){thermoParams(p.animation.params);}};
