import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="resistor-tree"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('I = 0.667 A');
        await slider.fill('1');await expect(out).toContainText('Uₗ = 3.00 V / Uᵣ = 2.00 V');
        await slider.press('ArrowRight');await expect(out).toContainText('Uₗ = 2.00 V / Uᵣ = 3.00 V');await expect(out).toContainText('P = 3.50 W');
        await slider.fill('3');await expect(out).toContainText('I = 0.833 A / Uₗ = 0.00 V');await expect(player.locator('svg')).toHaveAttribute('aria-label',/短絡/);
        await slider.fill('4');await expect(out).toContainText('Uᵣ = 0.00 V / P = 5.00 W');
        expect(await page.locator('#setup svg text,#answer-2 svg text,#answer-5 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('resistor-tree-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('resistor-tree-setup-'+width+'.png')});await page.locator('#answer-2 figure').first().screenshot({path:info.outputPath('resistor-tree-graph-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('2');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('P = 3.50 W');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('resistor-tree-print.png')});await page.emulateMedia({media:'screen'});
}
