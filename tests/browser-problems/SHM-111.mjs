import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
  const root=page.locator('[data-animation-kind="shm-111"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await root.locator('[data-reset]').click();await expect(out).toContainText('時刻 0.00 s');
    await slider.fill('0.32');await expect(out).toContainText('初回A滑走中にBは固着');
    await root.locator('[data-coupling]').selectOption('100');await expect(out).toContainText('初回A滑走中にBも滑走');
    await root.locator('[data-symmetry]').selectOption('equal');await expect(out).toContainText('初回A滑走中にBも滑走');
    await root.locator('[data-window]').selectOption('first');await expect(out).toContainText('時刻 29.50 s');await slider.fill('0.6');await expect(out).toContainText('時刻 31.00 s');await root.locator('[data-window]').selectOption('full');
    await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();
    await expect(page.locator('#setup svg text').filter({hasText:/^m$/}).first()).toHaveCSS('font-style','italic');
    await root.screenshot({path:info.outputPath('shm111-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('shm111-setup-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm111-print.png')});await page.emulateMedia({media:'screen'});
}
