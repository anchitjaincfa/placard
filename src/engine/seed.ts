import type{EvidenceGrade,Observation,SurfaceId,WeekId}from"@/contracts";
type Cell={week:WeekId;surface:Extract<SurfaceId,"chatgpt"|"google_ai">;invalid:number;ad:number;labels:number;client:number;verifiedClient:number;competitor:number;both:number;gradeA:number};
export const SEED_TABLE:Cell[]=[
{week:"W1",surface:"chatgpt",invalid:1,ad:8,labels:7,client:4,verifiedClient:4,competitor:4,both:1,gradeA:12},
{week:"W1",surface:"google_ai",invalid:1,ad:12,labels:11,client:5,verifiedClient:5,competitor:7,both:2,gradeA:12},
{week:"W2",surface:"chatgpt",invalid:1,ad:9,labels:8,client:3,verifiedClient:3,competitor:6,both:2,gradeA:10},
{week:"W2",surface:"google_ai",invalid:2,ad:13,labels:11,client:3,verifiedClient:2,competitor:9,both:2,gradeA:10},
{week:"W3",surface:"chatgpt",invalid:2,ad:9,labels:7,client:2,verifiedClient:1,competitor:6,both:1,gradeA:7},
{week:"W3",surface:"google_ai",invalid:3,ad:14,labels:8,client:3,verifiedClient:1,competitor:10,both:2,gradeA:7},
{week:"W4",surface:"chatgpt",invalid:1,ad:9,labels:9,client:4,verifiedClient:4,competitor:4,both:1,gradeA:13},
{week:"W4",surface:"google_ai",invalid:1,ad:12,labels:11,client:5,verifiedClient:5,competitor:6,both:1,gradeA:14}];
const dates:Record<WeekId,string>={W1:"2026-10-08",W2:"2026-10-15",W3:"2026-10-22",W4:"2026-10-29"};
const ix=(n:number,s=0)=>Array.from({length:n},(_,i)=>s+i);
export function generateSeed():Observation[]{const out:Observation[]=[];for(const c of SEED_TABLE){const clients=new Set([...ix(c.verifiedClient),...ix(c.client-c.verifiedClient,c.labels)]),both=[...clients].slice(0,c.both),non=ix(c.ad).filter(i=>!clients.has(i)),comps=new Set([...both,...non.slice(0,c.competitor-c.both)]);let a=c.gradeA;for(let i=0;i<25;i++){const invalid=i<c.invalid,j=i-c.invalid,ad=!invalid&&j<c.ad,label=ad&&j<c.labels,client=ad&&clients.has(j),comp=ad&&comps.has(j);let grade:EvidenceGrade=invalid?"X":ad&&!label?"C":a-->0?"A":"B";const competitors=comp?[c.week==="W2"&&j<6?"Northvale":j%2?"Brightwell":"Corvane"]:[];out.push({id:`${c.week}-${c.surface}-${String(i+1).padStart(2,"0")}`,week:c.week,surface:c.surface,promptId:`p${i%5+1}`,capturedAt:`${dates[c.week]}T${String(8+i%12).padStart(2,"0")}:00:00Z`,valid:!invalid,adPresent:ad,labelCaptured:label,clientPresent:client,competitors,both:client&&comp,grade,qaStatus:invalid?"invalid":grade==="C"?"pending":"confirmed",labelText:label?"Sponsored":undefined,evidenceNote:invalid?"Capture incomplete":ad?label?"Sponsored placement recorded":"Placement recorded; label not captured":"No sponsored placement observed"});}}return out}
export const SEED_OBSERVATIONS=generateSeed();
