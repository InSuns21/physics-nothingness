import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="mutual-induction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const [width,height] of [[1280,800],[768,1024],[390,844]]){await page.setViewportSize({width,height});await player.scrollIntoViewIfNeeded();await ready(page);await slider.fill('0.2');await expect(out).toContainText('U₁=1.100 V');await slider.fill('0.5');await expect(out).toContainText('U₂=0.000 V');await slider.fill('0.9');await expect(out).toContainText('S=0.140 V');await expect(player.locator('svg')).toBeVisible();await player.screenshot({path:info.outputPath('em019-'+width+'.png')});}
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
