import {test,expect} from '@playwright/test';
import {checkImmersedCart} from './immersed-cart-browser.mjs';
test('immersed cart supports playback, braking, mobile and print',async({page},info)=>{
 await page.goto('/problems/MEC-001.html');await page.locator('[data-open-answers]').click();
 await checkImmersedCart(page,info,async page=>{await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);});
});
