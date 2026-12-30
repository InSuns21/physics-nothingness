import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="stepped-float"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('x = 0.100 m');
        const initial=await player.locator('[data-float-body]').getAttribute('d');
        await slider.fill('0.5');await expect(out).not.toContainText('t = 0.000 s');
        expect(await player.locator('[data-float-body]').getAttribute('d')).not.toBe(initial);
        const rects=await player.evaluate(el=>['[data-float-motion]','.controls','[data-float-graph]'].map(s=>{const r=el.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom};}));
        expect(rects[0].bottom).toBeLessThanOrEqual(rects[1].top+1);
        expect(rects[1].bottom).toBeLessThanOrEqual(rects[2].top+1);
        await player.screenshot({path:info.outputPath('stepped-float-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('.controls')).toBeHidden();await expect(player.locator('[data-float-body]')).toBeVisible();await page.emulateMedia({media:'screen'});
}
