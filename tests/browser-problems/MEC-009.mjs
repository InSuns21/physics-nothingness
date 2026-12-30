import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="sliding-load"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('荷物 v = 6.00 m/s');
        await slider.fill('1');await expect(out).toContainText('荷物 v = 2.00 m/s / 台車 v = 2.00 m/s / 相対変位 = 3.00 m / 内部エネルギー増加 = 12.00 J / 荷物変位 = 4.00 m / 台車変位 = 1.00 m');
        await slider.fill('2');await expect(out).toContainText('内部エネルギー増加 = 12.00 J');
        expect(await player.locator('svg').first().evaluate(svg=>{
          const n=(s,a)=>Number(svg.querySelector(s).getAttribute(a));
          return n('[data-slide-load]','y')+n('[data-slide-load]','height')-n('[data-slide-deck]','y');
        })).toBe(0);
        await player.screenshot({path:info.outputPath('sliding-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('sliding-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
