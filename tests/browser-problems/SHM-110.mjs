import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
  const root=page.locator('[data-animation-kind="shm-110"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
  async function checkTypography(){
    const setup=page.locator('#setup svg');
    for(const [label,mass] of [['A, m','m'],['B, M','M']]){
      const mixed=setup.locator('text').filter({hasText:new RegExp('^'+label+'
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await expect(page.locator('#setup svg text').filter({hasText:/^L$/}).first()).toHaveCSS('font-family',/Times New Roman/);
    await checkTypography();
    await root.locator('[data-reset]').click();await expect(out).toContainText('最大間隔 3.00 cm');
    await slider.fill('0.334');await expect(out).toContainText('衝突 2 回');await expect(out).toContainText('最大間隔 1.50 cm');
    await slider.fill('0.667');await expect(out).toContainText('衝突 3 回');await expect(out).toContainText('累積散逸 3.32 mJ');
    await root.locator('[data-restitution]').selectOption('0.75');await expect(out).toContainText('最大間隔 2.53 cm');await checkTypography();
    await root.screenshot({path:info.outputPath('shm110-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('shm110-setup-'+width+'.png')});await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('shm110-graph-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm110-print.png')});await page.emulateMedia({media:'screen'});
}
)});
      await expect(mixed).toHaveCSS('font-style','normal');
      const variable=mixed.locator('tspan').filter({hasText:new RegExp('^'+mass+'
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await expect(page.locator('#setup svg text').filter({hasText:/^L$/}).first()).toHaveCSS('font-family',/Times New Roman/);
    await root.locator('[data-reset]').click();await expect(out).toContainText('最大間隔 3.00 cm');
    await slider.fill('0.334');await expect(out).toContainText('衝突 2 回');await expect(out).toContainText('最大間隔 1.50 cm');
    await slider.fill('0.667');await expect(out).toContainText('衝突 3 回');await expect(out).toContainText('累積散逸 3.32 mJ');
    await root.locator('[data-restitution]').selectOption('0.75');await expect(out).toContainText('最大間隔 2.53 cm');
    await root.screenshot({path:info.outputPath('shm110-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('shm110-setup-'+width+'.png')});await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('shm110-graph-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm110-print.png')});await page.emulateMedia({media:'screen'});
}
)});
      await expect(variable).toHaveCSS('font-style','italic');
      await expect(variable).toHaveCSS('font-family',/Times New Roman/);
    }
    const graph=page.locator('#answer-3 svg');
    for(const variable of await graph.locator('tspan.svg-math-label').all())await expect(variable).toHaveCSS('font-style','italic');
    for(const numeral of await graph.locator('tspan[baseline-shift]').all())await expect(numeral).toHaveCSS('font-style','normal');
    const axis=root.locator('[data-graph] svg text').filter({hasText:/^d \(cm\)$/});
    await expect(axis.locator('tspan.svg-math-label')).toHaveCSS('font-style','italic');
    await expect(axis.locator('tspan.svg-math-upright')).toHaveCSS('font-style','normal');
    for(const name of ['A','B'])await expect(root.locator('[data-motion] tspan').filter({hasText:new RegExp('^'+name+'
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await expect(page.locator('#setup svg text').filter({hasText:/^L$/}).first()).toHaveCSS('font-family',/Times New Roman/);
    await root.locator('[data-reset]').click();await expect(out).toContainText('最大間隔 3.00 cm');
    await slider.fill('0.334');await expect(out).toContainText('衝突 2 回');await expect(out).toContainText('最大間隔 1.50 cm');
    await slider.fill('0.667');await expect(out).toContainText('衝突 3 回');await expect(out).toContainText('累積散逸 3.32 mJ');
    await root.locator('[data-restitution]').selectOption('0.75');await expect(out).toContainText('最大間隔 2.53 cm');
    await root.screenshot({path:info.outputPath('shm110-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('shm110-setup-'+width+'.png')});await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('shm110-graph-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm110-print.png')});await page.emulateMedia({media:'screen'});
}
)})).toHaveCSS('font-style','normal');
  }
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await expect(page.locator('#setup svg text').filter({hasText:/^L$/}).first()).toHaveCSS('font-family',/Times New Roman/);
    await root.locator('[data-reset]').click();await expect(out).toContainText('最大間隔 3.00 cm');
    await slider.fill('0.334');await expect(out).toContainText('衝突 2 回');await expect(out).toContainText('最大間隔 1.50 cm');
    await slider.fill('0.667');await expect(out).toContainText('衝突 3 回');await expect(out).toContainText('累積散逸 3.32 mJ');
    await root.locator('[data-restitution]').selectOption('0.75');await expect(out).toContainText('最大間隔 2.53 cm');
    await root.screenshot({path:info.outputPath('shm110-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('shm110-setup-'+width+'.png')});await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('shm110-graph-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm110-print.png')});await page.emulateMedia({media:'screen'});
}
