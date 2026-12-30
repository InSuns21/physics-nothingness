import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="cell-array"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('負荷 153.6 W / 内部 38.4 W');
        await slider.press('ArrowRight');await expect(out).toContainText('負荷 240.0 W / 内部 240.0 W');
        await expect(player.locator('[data-cell-point]')).toHaveAttribute('cx','119');
        await slider.fill('2');await expect(out).toContainText('負荷 153.6 W / 内部 614.4 W');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        expect(await page.locator('#setup svg text,#answer-3 svg text,#answer-4 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('cell-array-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('[data-cell-graphic] svg')).toBeVisible();await expect(play).toBeHidden();await expect(out).toContainText('負荷 240.0 W');await page.emulateMedia({media:'screen'});
}
