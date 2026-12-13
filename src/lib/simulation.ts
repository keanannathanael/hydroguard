export type Terrain = "road" | "building" | "green" | "water" | "soil";
export type Cell = { id:number; x:number; y:number; elevation:number; depth:number; infiltration:number; drainage:number; terrain:Terrain; pump:number };
export type SimulationInput = { rainfallMmHour:number; durationMinutes:number; steps?:number };
export type SimulationResult = { cells:Cell[]; initialVolumeM3:number; finalVolumeM3:number; peakDepthM:number; floodedCells:number; steps:number; massBalanceErrorM3:number };
const W=12,H=12,CELL_AREA=100;
const terrainFor=(x:number,y:number):Terrain=>((x*7+y*11)%17===0?"water":(x*3+y*5)%9===0?"green":(x+y)%7===0?"building":(x+y)%4===0?"road":"soil");
export function createCityGrid():Cell[]{return Array.from({length:W*H},(_,id)=>{const x=id%W,y=Math.floor(id/W);const terrain=terrainFor(x,y);const hill=0.8+((x*13+y*7)%11)*0.045;const valley=(Math.abs(x-5.5)+Math.abs(y-5.5))*0.018;return{id,x,y,elevation:Number((hill+valley).toFixed(3)),depth:0,infiltration:terrain==="green"?18:terrain==="soil"?8:0,drainage:terrain==="road"?14:terrain==="building"?5:terrain==="water"?0:3,terrain,pump:0}})}
export function runSimulation(input:SimulationInput, source=createCityGrid()):SimulationResult{
 const cells=source.map(c=>({...c,depth:0}));
 const durationMinutes=Number.isFinite(input.durationMinutes)?Math.max(0,input.durationMinutes):0;
 const rainfallMmHour=Number.isFinite(input.rainfallMmHour)?Math.max(0,input.rainfallMmHour):0;
 const requestedSteps=input.steps!==undefined&&Number.isFinite(input.steps)?Math.floor(input.steps):Math.ceil(durationMinutes/5);
 const steps=Math.max(1,Math.min(240,requestedSteps));
 const dt=durationMinutes/steps/60;
 const rain=rainfallMmHour/1000*dt;
 let rainVolume=0,lossVolume=0; 
 for(let step=0;step<steps;step++){
  for(const c of cells){const runoffFactor=c.terrain==="green"||c.terrain==="soil"?0.72:0.96;const added=rain*runoffFactor;c.depth+=added;rainVolume+=added*CELL_AREA;
   const infiltration=Math.min(c.depth,(c.infiltration/1000)*dt);const drain=Math.min(Math.max(0,c.depth-infiltration),(c.drainage/1000)*dt);const pump=Math.min(Math.max(0,c.depth-infiltration-drain),(c.pump/1000)*dt);c.depth-=infiltration+drain+pump;lossVolume+=(infiltration+drain+pump)*CELL_AREA;
  }
  const delta=new Float64Array(cells.length);
  for(const c of cells){const neighbors=[c.y>0?c.id-W:-1,c.x<W-1?c.id+1:-1,c.y<H-1?c.id+W:-1,c.x>0?c.id-1:-1].filter(i=>i>=0);const surface=c.elevation+c.depth;const lower=neighbors.map(i=>({i,head:surface-(cells[i].elevation+cells[i].depth)})).filter(n=>n.head>0.002);if(!lower.length||c.depth<=0)continue;const totalHead=lower.reduce((s,n)=>s+n.head,0);const movable=Math.min(c.depth*0.22,c.depth*0.22);for(const n of lower){const amount=movable*n.head/totalHead;delta[c.id]-=amount;delta[n.i]+=amount;}}
  for(let i=0;i<cells.length;i++)cells[i].depth=Math.max(0,cells[i].depth+delta[i]);
 }
 const initialVolume=0;const finalVolume=cells.reduce((s,c)=>s+c.depth*CELL_AREA,0);const expected=rainVolume-lossVolume;
 return{cells,initialVolumeM3:initialVolume,finalVolumeM3:finalVolume,peakDepthM:Math.max(...cells.map(c=>c.depth)),floodedCells:cells.filter(c=>c.depth>=0.05).length,steps,massBalanceErrorM3:finalVolume-expected};
}
export function riskLabel(depth:number){if(depth>=0.5)return"Kritis";if(depth>=0.3)return"Bahaya";if(depth>=0.2)return"Siaga";if(depth>=0.05)return"Waspada";return"Normal"}
export const CELL_AREA_M2=CELL_AREA;
