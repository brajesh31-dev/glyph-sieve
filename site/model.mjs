export const maxUnits=240;
export function tokens(text,mode,fold=false){if(typeof text!=='string'||Array.from(text).length>maxUnits||!['codepoint','word'].includes(mode)||typeof fold!=='boolean')throw Error('Use a valid mode and at most 240 Unicode code points per input');
 const value=fold?text.toLowerCase():text;if(Array.from(value).length>maxUnits)throw Error('Folded text exceeds 240 code points');
 return mode==='word'?value.trim().split(/\s+/u).filter(Boolean):Array.from(value)}
export function serialize(xs,mode){return xs.join(mode==='word'?' ':'')}
export function alignment(draft,reference){for(const xs of [draft,reference])if(!Array.isArray(xs)||xs.length>2*maxUnits||!xs.every(x=>typeof x==='string'))throw Error('Invalid bounded token list');
 const n=draft.length,m=reference.length,d=Array.from({length:n+1},()=>new Uint16Array(m+1));
 for(let i=n;i>=0;i--)for(let j=m;j>=0;j--){if(i===n)d[i][j]=m-j;else if(j===m)d[i][j]=n-i;else d[i][j]=Math.min(d[i+1][j]+1,d[i][j+1]+1,d[i+1][j+1]+Number(draft[i]!==reference[j]))}
 let i=0,j=0;const rows=[];while(i<n||j<m){const value=d[i][j];if(i<n&&j<m&&draft[i]===reference[j]&&value===d[i+1][j+1]){rows.push({type:'match',draftIndex:i,referenceIndex:j,from:draft[i],to:reference[j]});i++;j++}else if(i<n&&j<m&&value===1+d[i+1][j+1]){rows.push({type:'replace',draftIndex:i,referenceIndex:j,from:draft[i],to:reference[j]});i++;j++}else if(i<n&&value===1+d[i+1][j]){rows.push({type:'delete',draftIndex:i,referenceIndex:j,from:draft[i],to:null});i++}else{rows.push({type:'insert',draftIndex:i,referenceIndex:j,from:null,to:reference[j]});j++}}
 const counts={match:0,replace:0,delete:0,insert:0};for(const r of rows)counts[r.type]++;
 return {distance:d[0][0],rows,counts,rate:m?d[0][0]/m:null,referenceLength:m,draftLength:n}}
export function initial(reference,draft,mode='codepoint',fold=false){return {reference:tokens(reference,mode,fold),original:tokens(draft,mode,fold),working:tokens(draft,mode,fold),mode,fold,previous:null}}
export function accept(state,index){const row=alignment(state.working,state.reference).rows[index];if(!row||row.type==='match')throw Error('Choose a current edit row');const working=[...state.working];if(row.type==='replace')working.splice(row.draftIndex,1,row.to);else if(row.type==='delete')working.splice(row.draftIndex,1);else working.splice(row.draftIndex,0,row.to);return {...state,working,previous:state.working}}
export function acceptAll(state){return {...state,working:[...state.reference],previous:state.working}}
export function undo(state){return state.previous===null?state:{...state,working:state.previous,previous:null}}
export function reset(state){return {...state,working:[...state.original],previous:null}}
