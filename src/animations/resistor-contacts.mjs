import {contactAnimation} from '../physics/resistor-contacts.mjs';
import {contactParams} from '../physics/resistor-contacts.mjs';

export default {
  kind: 'resistor-contacts',
  render: contactAnimation,
  playerModule: 'resistor-contacts-player.mjs',
  playerExport: 'attachContactPlayer',
  validate(p){
    contactParams(p.animation.params);
  },
};
