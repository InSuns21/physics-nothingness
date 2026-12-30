import {thermoOpticAnimation} from '../physics/thermo-optic-fringes.mjs';

export default {
  kind: 'thermo-optic-fringes',
  render: thermoOpticAnimation,
  playerModule: 'thermo-optic-fringes-player.mjs',
  playerExport: 'attachThermoOpticPlayer',
};
