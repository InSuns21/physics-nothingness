import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="field-cycle-impulse"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0.05');await expect(out).toContainText('I=-0.0200 A');await expect(out).toContainText('F右=-0.000400 N');
        await slider.fill('0.15');await expect(out).toContainText('I=0 A');await expect(out).toContainText('累積力積=-0.0000400 N·s');
        await slider.fill('0.3');await expect(out).toContainText('I=0.0100 A');await expect(out).toContainText('F右=0.000200 N');
        await slider.fill('0.4');await expect(out).toContainText('累積力積=0 N·s');await expect(out).toContainText('累積熱量=0.000120 J');
        await player.screenshot({path:info.outputPath('em-026-'+width+'.png')});
        await player.locator('[data-reset]').click();await slider.press('ArrowRight');await expect(out).toContainText('t=0.00500 s');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});
        for(const label of ['追加試行の固定長方形枠','電圧の位相ベクトル','起電力、電流、容量電圧をそれぞれの振幅で規格化']){
          const figure=page.locator('svg[aria-label*="'+label+'"]');await expect(figure).toBeVisible();
          const box=await figure.boundingBox();expect(box.width).toBeGreaterThan(100);
        }
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await slider.fill('0.4');await page.emulateMedia({media:'print'});await expect(player.locator('[data-field-device] svg')).toBeVisible();await expect(player.locator('[data-field-graph] svg')).toBeVisible();await expect(play).toBeHidden();await expect(page.locator('svg[aria-label*="電圧の位相ベクトル"]')).toBeVisible();await page.emulateMedia({media:'screen'});
}
