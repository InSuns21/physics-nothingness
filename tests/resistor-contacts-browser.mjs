import {expect} from '@playwright/test';
export async function checkResistorContacts(page,info,ready){
 const player=page.locator('[data-animation-kind="resistor-contacts"]'),x=player.locator('[data-contact-x]'),y=player.locator('[data-contact-y]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await y.fill('0.6');await x.fill('0.1');await expect(out).toContainText('Q = -20.0 µC / U = 40.0 µJ');
  await x.fill('0.3');await expect(out).toContainText('Q = 0.0 µC');await expect(player.locator('[data-contact-p-sign]')).toHaveText('0');
  await x.fill('0.5');await expect(out).toContainText('Q = 20.0 µC');await expect(player.locator('[data-contact-p-sign]')).toHaveText('+');
  await x.fill('0.3');await y.fill('0.4');await expect(out).toContainText('Q = 10.0 µC');await expect(player.locator('[data-contact-s-sign]')).toHaveText('−');
  await player.screenshot({path:info.outputPath('resistor-contacts-'+width+'.png')});
  await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await x.inputValue())).toBeGreaterThan(.1);await play.click();
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('resistor-contacts-print.png')});await page.emulateMedia({media:'screen'});
}
