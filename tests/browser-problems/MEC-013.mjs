import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="gravity-gradient"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),common=player.locator('[data-common-accel]');
      for(const [width,height] of [[1280,720],[768,1024],[390,640]]){
        await page.setViewportSize({width,height});await ready(page);
        await common.selectOption('1');await slider.fill('10');await expect(out).toContainText('Aの変位 250.0 m');await expect(out).toContainText('間隔の増加 150.0 m');
        await common.selectOption('0');await expect(out).toContainText('Aの変位 200.0 m');await expect(out).toContainText('Bの変位 50.0 m');await expect(out).toContainText('間隔の増加 150.0 m');
        await expect(player.locator('[data-gradient-ball]')).toHaveCount(2);
        // Geometry: physical scene and the complete controls stay within one viewport.
        const scene=player.locator('[data-gradient-graphic] svg'),controls=player.locator('.controls'),graph=player.locator('[data-gradient-graph] svg');
        await slider.scrollIntoViewIfNeeded();
        const a=await scene.boundingBox(),c=await controls.boundingBox(),g=await graph.boundingBox();
        expect(c.y-a.y-a.height).toBeGreaterThanOrEqual(-1);
        expect(c.y-a.y-a.height).toBeLessThanOrEqual(24);
        expect(c.y+c.height-a.y).toBeLessThanOrEqual(height);
        expect(g.y).toBeGreaterThan(c.y+c.height);
        expect(a.height).toBeLessThanOrEqual(255);
        expect(g.height).toBeLessThanOrEqual(306);
        const before=await player.locator('[data-gradient-ball="A"]').getAttribute('cx');
        await slider.fill('5');
        expect(await player.locator('[data-gradient-ball="A"]').getAttribute('cx')).not.toBe(before);
        await expect(out).toContainText('間隔の増加 37.5 m');
        await expect(player.locator('[data-gradient-point]')).toHaveAttribute('cx','213');
        await slider.fill('10');
        await player.screenshot({path:info.outputPath('gravity-gradient-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('gradient-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('10');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(player.locator('[data-gradient-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('gravity-gradient-print.png')});await page.emulateMedia({media:'screen'});
}
