import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="wedge-support"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('静止可能');
        await slider.fill('6');await expect(out).toContainText('13.00 N、V = 33.00 N');await slider.press('ArrowRight');await expect(out).toContainText('静止可能');
        await slider.press('ArrowRight');await expect(out).toContainText('右の摩擦不足');
        await slider.fill('-20');await expect(out).toContainText('静止可能（限界）');await expect(player.locator('[data-wedge-marker]')).toBeVisible();
        expect(await page.locator('#setup svg text,#answer-4 svg text,[data-animation-kind="wedge-support"] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('wedge-support-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('6');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(out).toContainText('静止可能');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('wedge-support-print.png')});await page.emulateMedia({media:'screen'});
}
