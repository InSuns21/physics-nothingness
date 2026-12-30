import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/prepare-ci-browser.sh',import.meta.url));
function shell(body){
  const result=spawnSync('bash',['-eu','-c','source "$1"; '+body,'bash',script],{encoding:'utf8'});
  assert.ifError(result.error);
  return {status:result.status,out:result.stdout+result.stderr};
}
test('fast path does not run the full installer when verification succeeds',()=>{
  const r=shell('fast_supported(){ return 0; }; fast_setup(){ echo FAST; }; verify_browser(){ echo VERIFIED; }; full_setup(){ echo FULL; }; prepare_browser');
  assert.equal(r.status,0);assert.match(r.out,/FAST/);assert.match(r.out,/VERIFIED/);assert.match(r.out,/route=fast/);assert.doesNotMatch(r.out,/FULL/);
});
test('unknown platform and failed fast install or verification use original setup',()=>{
  for(const failure of ['fast_supported','fast_setup','verify_browser']){
    const r=shell('fast_supported(){ echo SUPPORTED; }; fast_setup(){ echo FAST; }; full_setup(){ echo FULL; }; verify_browser(){ echo VERIFIED; }; '+(failure==='verify_browser'?'attempt=0; verify_browser(){ attempt=$((attempt+1)); [[ $attempt -gt 1 ]]; }; ':failure+'(){ return 1; }; ')+'prepare_browser');
    assert.equal(r.status,0,r.out);assert.match(r.out,/FULL/);assert.match(r.out,/route=fallback/);
  }
});
test('failed fallback or second verification fails the job',()=>{
  for(const body of ['full_setup(){ return 1; }; verify_browser(){ return 0; };','full_setup(){ return 0; }; verify_browser(){ return 1; };']){
    const r=shell('fast_supported(){ return 1; }; '+body+'prepare_browser');
    assert.notEqual(r.status,0);assert.match(r.out,/::error::/);assert.doesNotMatch(r.out,/route=fallback/);
  }
});
test('only missing packages are installed and the original fonts are retained',()=>{
  const r=shell('package_installed(){ [[ "$1" != fonts-noto-cjk && "$1" != fonts-ipafont-gothic ]]; }; sudo(){ printf "sudo %s\\n" "$*"; }; install_missing_packages');
  assert.equal(r.status,0);assert.match(r.out,/sudo apt-get install -y --no-install-recommends fonts-ipafont-gothic fonts-noto-cjk/);
  assert.doesNotMatch(r.out,/sudo .* update/);
  const done=shell('package_installed(){ return 0; }; sudo(){ echo UNEXPECTED; return 1; }; install_missing_packages');
  assert.equal(done.status,0);assert.doesNotMatch(done.out,/UNEXPECTED/);
});
test('fast install propagates missing-package failure',()=>{
  const r=shell('install_missing_packages(){ return 1; }; npx(){ echo UNEXPECTED; }; fast_setup');
  assert.notEqual(r.status,0);assert.doesNotMatch(r.out,/UNEXPECTED/);
});
