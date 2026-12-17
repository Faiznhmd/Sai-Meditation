export type Evidence={score:number;attended:number;homePractice:number;allSkills:boolean;leadership:boolean;mentorship:boolean;excellenceProject:boolean;masteryProject:boolean;communityProject:boolean};
export function weightedScore(attendance:number,homePractice:number,skills:number,conduct:number){for(const n of [attendance,homePractice,skills,conduct])if(!Number.isFinite(n)||n<0||n>100)throw new Error('Scores must be between 0 and 100.');return (attendance*25+homePractice*25+skills*30+conduct*20)/100;}
// Provisional user-authorized policy: exact half-open bands; no rounding up.
export function eligibleLevel(program:string,e:Evidence):string|null {
 if(e.score<70||e.score>100)return null;
 if(program==='LW'){
  if(e.score===100)return e.attended>=9&&e.homePractice>=90&&e.leadership&&e.mentorship&&e.excellenceProject?'PL':null;
  if(e.score>=90)return e.attended>=9&&e.homePractice>=90&&e.leadership?'GD':null;
  if(e.score>=80)return e.attended>=8&&e.homePractice>=70&&e.allSkills?'SV':null;
  return e.attended>=7&&e.homePractice>=50?'BR':null;
 }
 if(program==='YC'){
  if(e.score===100)return e.attended>=11&&e.homePractice>=90&&e.masteryProject&&e.mentorship&&e.communityProject?'LD':null;
  if(e.score>=90)return e.attended>=11&&e.homePractice>=90&&e.masteryProject?'MA':null;
  if(e.score>=80)return e.attended>=10&&e.homePractice>=70&&e.allSkills?'FL':null;
  return e.attended>=9&&e.homePractice>=50?'FN':null;
 }return null;
}
