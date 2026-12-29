import {test,expect} from '@playwright/test';
import {checkResistorContacts} from './resistor-contacts-browser.mjs';
test('resistor contacts demonstrate signed charge, null and print',async({page},info)=>{
 await page.goto('/problems/EM-001.html');await page.locator('[data-open-answers]').click();
 await checkResistorContacts(page,info,async page=>{await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);});
});
