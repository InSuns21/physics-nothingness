import {expect} from '@playwright/test';
import {checkResistorContacts} from '../resistor-contacts-browser.mjs';

export default async function check({page,info,ready,p}){
      await checkResistorContacts(page,info,ready);
}
