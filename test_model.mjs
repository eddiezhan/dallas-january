import assert from 'node:assert/strict';
import {analyze,rate} from './model.mjs';
// 回归：排除自身、处理平局与不同赛季、无对照不计为零；取消比赛不补胜场。
const row=(team,year,w,l,t,stage)=>({team,year,w,l,t,stage});
const sample=[row('DAL',2020,11,4,1,2),row('A',2020,11,5,0,3),row('B',2020,12,4,0,2),row('C',2020,8,8,0,3),row('X',2021,12,4,0,4),row('DAL',2022,13,4,0,3)];
assert.equal(rate(sample[0]),11.5/16);
const result=analyze(sample,'DAL',.7);
assert.equal(result.matched,1);assert.equal(result.actual,0);assert.equal(result.expected,.5);
assert.equal(result.seasons[1].baseline,null);
assert.equal(analyze(sample,'C',.65).seasons.length,0);
console.log('peer comparison checks passed');
