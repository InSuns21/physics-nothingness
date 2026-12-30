import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="hydrogen-cascade"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      await expect(out).toContainText('現在 n=4');
      for(const [width,height] of [[1280,720],[768,1024],[390,640]]){await page.setViewportSize({width,height});await ready(page);await player.locator('[data-cascade-route]').selectOption('0');await player.locator('[data-reset]').click();await slider.fill('1');await expect(out).toContainText('486.3 nm');await player.locator('[data-cascade-route]').selectOption('1');await slider.fill('2');await expect(out).toContainText('656.5 nm');await slider.fill('3');await expect(out).toContainText('12.750 eV');await player.screenshot({path:info.outputPath('atm-007-'+width+'.png')});}
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
