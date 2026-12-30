import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="settling-drag"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),trial=player.locator('[data-mass]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('0.014');await player.locator('[data-reset]').click();
        await expect(out).toContainText('v = 0.000 m/s');await expect(out).toContainText('a = 2.857 m/s²');
        await slider.fill('2');await expect(out).toContainText('v = 0.200 m/s');
        await expect(player.locator('[data-settling-point]')).toBeVisible();
        await trial.selectOption('0.046');await expect(out).toContainText('a = 7.826 m/s²');
        await slider.fill('2');await expect(out).toContainText('v = 0.600 m/s');await expect(out).toContainText('抵抗 = 0.360 N');
        expect(await player.locator('[data-settling-body]').evaluate(el=>Number(el.getAttribute('y'))+Number(el.getAttribute('height'))<222)).toBe(true);
        await player.screenshot({path:info.outputPath('settling-'+width+'.png')});
        await page.locator('#setup figure').first().screenshot({path:info.outputPath('settling-setup-'+width+'.png')});
        await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('settling-graph-'+width+'.png')});
        expect(await page.locator('#setup svg text,#answer-3 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.scrollIntoViewIfNeeded();
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('2');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('m = 46.0 g');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('settling-print.png')});await page.emulateMedia({media:'screen'});
}
