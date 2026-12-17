import {describe,it,expect} from 'vitest';
import {weightedScore,eligibleLevel,type Evidence} from './scoring.js';
const full:Evidence={score:100,attended:12,homePractice:100,allSkills:true,leadership:true,mentorship:true,excellenceProject:true,masteryProject:true,communityProject:true};
describe('certification rules',()=>{
 it('uses all four weights without rounding',()=>expect(weightedScore(80,90,75,100)).toBe(85));
 it('uses provisional fractional bands',()=>expect(eligibleLevel('LW',{...full,score:79.5})).toBe('BR'));
 it('never awards based on score alone',()=>{expect(eligibleLevel('LW',{...full,score:90,attended:8})).toBeNull();expect(eligibleLevel('YC',{...full,score:100,communityProject:false})).toBeNull();expect(eligibleLevel('LW',{...full,mentorship:false})).toBeNull();});
 it('checks every boundary',()=>{for(const [score,lw,yc] of [[69.99,null,null],[70,'BR','FN'],[80,'SV','FL'],[90,'GD','MA'],[99.99,'GD','MA'],[100,'PL','LD']] as const){expect(eligibleLevel('LW',{...full,score})).toBe(lw);expect(eligibleLevel('YC',{...full,score})).toBe(yc);}});
 it('rejects invalid normalized inputs',()=>expect(()=>weightedScore(101,0,0,0)).toThrow());
});
