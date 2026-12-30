import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="two-rod-induction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      await expect(out).toContainText('I 2.000 A');
      for(const [width,height] of [[1280,720],[768,1024],[390,640]]){
        await page.setViewportSize({width,height});await ready(page);
        await player.locator('[data-reset]').click();const before=await player.locator('[data-rod="B"]').getAttribute('x');
        await slider.fill('2');
        await expect(out).toContainText('I 0.271 A');await expect(out).toContainText('H 2.945 J');
        expect(await player.locator('[data-rod="B"]').getAttribute('x')).not.toBe(before);
        await expect(player.locator('[data-rod-point="A"]')).toHaveAttribute('cx','217');
        const a=await player.locator('[data-rod-motion] svg').boundingBox(),c=await player.locator('.controls').boundingBox(),g=await player.locator('[data-rod-graph] svg').boundingBox();
        expect(a.height).toBeLessThanOrEqual(255);expect(c.y+c.height-a.y).toBeLessThan(height);expect(g.y).toBeGreaterThan(c.y);
        await player.screenshot({path:info.outputPath('em-008-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-rod-motion] svg')).toBeVisible();await expect(player.locator('[data-rod-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
