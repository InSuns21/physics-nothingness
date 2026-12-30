import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      // A raw '<' in TeX can swallow the rest of a question as an HTML tag
      // without producing mjx-merror. Check actual rendered formula counts and prose.
      for(const [prefix,items] of [['q',p.questions.slice(0,2)],['answer',p.solution.slice(0,2)]]){
        for(const item of items){
          const section=page.locator('#'+prefix+'-'+item.id);
          const expected=(item.html.match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g)||[]).length;
          await expect(section.locator('mjx-container')).toHaveCount(expected);
          await expect(section).not.toContainText(/\\[([]/);
        }
      }
      await expect(page.locator('#q-2')).toContainText('とし、惑星外部で楕円軌道が実現するものとする。');
      await expect(page.locator('#q-2')).toContainText('P が近点または遠点になる条件も述べよ。');
      const player=page.locator('[data-animation-kind="orbit-shift"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),trial=player.locator('[data-orbit-trial]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption({index:0});await slider.fill('0.5');await expect(out).toContainText('24.00 × 10⁶ m');await expect(out).toContainText('3.46 km/s');
        await trial.selectOption({index:1});await slider.fill('0.5');await expect(out).toContainText('6.00 × 10⁶ m');await expect(out).toContainText('9.80 km/s');
        await trial.selectOption({index:2});await slider.fill('0.5');await expect(out).toContainText('18.00 × 10⁶ m');await player.screenshot({path:info.outputPath('orbit-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
