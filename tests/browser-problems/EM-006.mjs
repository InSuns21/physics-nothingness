import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="sector-flux"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0.2');await expect(out).toContainText('I = 0.000 A');
        await slider.fill('0.6');await expect(out).toContainText('I = 0.200 A');
        await slider.fill('1');await expect(out).toContainText('I = 0.000 A');
        await slider.fill('1.4');await expect(out).toContainText('I = -0.200 A');
        await slider.press('End');await expect.poll(async()=>Number(await slider.inputValue())).toBeCloseTo(2*Math.PI/4,12);await expect(out).toContainText('熱 = 6.28 mJ');
        const gap=await player.evaluate(el=>el.querySelector('.controls').getBoundingClientRect().top-el.querySelector('[data-sector-graphic]').getBoundingClientRect().bottom);expect(gap).toBeLessThan(150);
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
        await player.screenshot({path:info.outputPath('sector-flux-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-sector-graphic] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
