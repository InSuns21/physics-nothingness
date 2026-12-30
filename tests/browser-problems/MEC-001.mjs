import {expect} from '@playwright/test';
import {checkImmersedCart} from '../immersed-cart-browser.mjs';

export default async function check({page,info,ready,p}){
      await checkImmersedCart(page,info,ready);
}
