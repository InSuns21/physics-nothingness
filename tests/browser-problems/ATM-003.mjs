import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="electron-diffraction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),order=player.locator('[data-order]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await order.selectOption('1');await player.locator('[data-reset]').click();await expect(out).toContainText('Y = 80.00');await expect(out).toContainText('前方最大次数 = 8');
        await order.selectOption('10');await slider.fill('129');await expect(out).toContainText('回折方向なし');await expect(player.locator('[data-diffraction-ray]')).toHaveCount(0);
        await slider.fill('130');await expect(out).toContainText('90°');await expect(out).toContainText('前方最大次数 = 9');await expect(player.locator('[data-diffraction-grazing]')).toHaveCount(1);await expect(player.locator('[data-diffraction-grazing]')).toHaveAttribute('stroke-width','2');await player.screenshot({path:info.outputPath('diffraction-grazing-'+width+'.png')});
        await slider.fill('131');await expect(player.locator('[data-diffraction-ray]')).toHaveCount(2);
        await order.selectOption('6');await slider.fill('130');await expect(out).toContainText('36.87°');
        await player.screenshot({path:info.outputPath('diffraction-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('diffraction-setup-'+width+'.png')});await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('diffraction-graph-'+width+'.png')});
        expect(await page.locator('#setup svg text,#answer-3 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.scrollIntoViewIfNeeded();await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(100);await play.click();
      }
      await slider.fill('280');await order.selectOption('14');await expect(out).toContainText('前方最大次数 = 14');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('14 次');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('diffraction-print.png')});await page.emulateMedia({media:'screen'});
}
