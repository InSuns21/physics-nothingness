import {readFileSync} from 'node:fs';
export const scope=process.env.CI_SCOPE==='selected'?JSON.parse(readFileSync('.ci-scope.json','utf8')):null;
if(scope&&scope.mode!=='selected')throw Error('invalid selected scope');
export const wantsProblem=id=>!scope||scope.problems.includes(id);
export const wantsCategory=id=>!scope||scope.categories.includes(id);
export const wantsFormula=id=>!scope||scope.formulas.includes(id);
