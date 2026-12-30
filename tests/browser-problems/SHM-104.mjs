import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="shm-coincidence"]'),slider=player.locator('[data-time]'),phase=player.locator('[data-coincidence-phase]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await phase.selectOption('0');await player.locator('[data-reset]').click();await expect(out).toContainText('印1 0.120 m / 印2 0.120 m');
        await slider.fill('0.5');await expect(out).toContainText('印1 -0.120 m / 印2 0.120 m');
        await phase.selectOption('1');await slider.fill('0.25');await expect(out).toContainText('印1 0.000 m / 印2 0.000 m / 相対速度 1.885 m/s');
        const a=Number(await player.locator('[data-coincidence-marker="1"]').getAttribute('cx')),b=Number(await player.locator('[data-coincidence-marker="2"]').getAttribute('x'))+6;
        expect(Math.abs(a-b)).toBeLessThan(0.001);
        expect(await player.locator('svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('shm-104-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(player.locator('svg').last()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
