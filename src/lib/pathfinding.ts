import type {Cell} from "./simulation";
export type RouteResult={path:number[];cost:number;distance:number;reachable:boolean};
export function findSafeRoute(cells:Cell[],start:number,target:number):RouteResult{
 const byId=new Map(cells.map(c=>[c.id,c]));const startCell=byId.get(start),targetCell=byId.get(target);if(!startCell||!targetCell||startCell.depth>=0.5||targetCell.depth>=0.5)return{path:[],cost:Infinity,distance:0,reachable:false};
 const dist=new Map<number,number>([[start,0]]),prev=new Map<number,number>(),visited=new Set<number>();
 while(visited.size<cells.length){let current=-1,best=Infinity;for(const [id,cost] of dist){if(!visited.has(id)&&cost<best){best=cost;current=id}}if(current<0||current===target)break;visited.add(current);
  const c=byId.get(current)!;const neighbors=[c.y>0?current-12:-1,c.x<11?current+1:-1,c.y<11?current+12:-1,c.x>0?current-1:-1].filter(id=>id>=0);
  for(const id of neighbors){const n=byId.get(id)!;if(n.depth>=0.5)continue;const depthPenalty=n.depth<0.05?1:n.depth<0.2?2:n.depth<0.3?5:12;const terrainPenalty=n.terrain==="building"?1.5:1;const candidate=best+depthPenalty*terrainPenalty;if(candidate<(dist.get(id)??Infinity)){dist.set(id,candidate);prev.set(id,current)}}
 }
 if(!dist.has(target))return{path:[],cost:Infinity,distance:0,reachable:false};const path=[target];while(path[0]!==start){const p=prev.get(path[0]);if(p===undefined)return{path:[],cost:Infinity,distance:0,reachable:false};path.unshift(p)}return{path,cost:dist.get(target)!,distance:path.length-1,reachable:true};
}
