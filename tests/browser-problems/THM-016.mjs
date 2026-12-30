import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="contact-thermal-resistance"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('熱流率 10.00 W');await expect(out).toContainText('左 320.00 K・右 310.00 K');
  await slider.fill('8');await expect(out).toContainText('熱流率 6.00 W');await expect(out).toContainText('左 318.00 K・右 312.00 K');
  await expect(player.locator('[data-contact-profile] svg')).toBeVisible();await player.screenshot({path:info.outputPath('contact-thermal-'+width+'.png')});
  await slider.fill('12');await expect(out).toContainText('熱流率 4.29 W');
  await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(4);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
  await page.emulateMedia({media:'print'});await expect(player.locator('[data-contact-graphic] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
 }
}
