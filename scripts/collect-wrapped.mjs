import fs from 'node:fs/promises';
const repo=process.env.GITHUB_REPOSITORY;
const token=process.env.GH_TOKEN;
const now=new Date();
const local=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
const [year,month,day]=local.split('-').map(Number);
const edition=month===12&&day>=2?year+1:year;
const releaseYear=year;
const mode=process.env.WRAPPED_MODE||'track';
const start=new Date(Date.UTC((mode==='release'?releaseYear:edition)-1,11,2,5)).toISOString();
async function api(path,params={}){
 const url=new URL('https://api.github.com/repos/'+repo+'/'+path);
 for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
 const res=await fetch(url,{headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});
 if(!res.ok)throw Error('GitHub '+res.status+' '+path);
 return res.json();
}
async function pages(path,params){
 const items=[];
 for(let page=1;;page++){const batch=await api(path,{...params,per_page:100,page});items.push(...batch);if(batch.length<100)return items;}
}
const prs=(await pages('pulls',{state:'closed',sort:'updated',direction:'desc'})).filter(p=>p.merged_at&&p.merged_at>=start&&p.merged_at<=now.toISOString()&&!p.title.startsWith('Wrapped evidence:')&&!p.title.startsWith('Annual Wrapped draft:')).sort((a,b)=>a.merged_at.localeCompare(b.merged_at));
const records=prs.map(p=>({number:p.number,title:p.title,merged_at:p.merged_at,url:p.html_url,merge_commit:p.merge_commit_sha}));
const commits=(await pages('commits',{sha:'main',since:start})).filter(c=>!c.commit.message.startsWith('Wrapped evidence:')&&!c.commit.message.startsWith('Annual Wrapped draft:')).map(c=>({sha:c.sha,date:c.commit.committer.date,title:c.commit.message.split('\n')[0],url:c.html_url}));
const target=mode==='release'?releaseYear:edition;
await fs.mkdir('docs/wrapped',{recursive:true});
await fs.writeFile('docs/wrapped/'+target+'.json',JSON.stringify({edition:target,period_start:start,as_of:local,merged_pull_requests:records,commits,limitations:['Merged is not equivalent to deployed.','Catalog, approval and audience totals require separately verified snapshots.','Historical design is preserved in commit references; screenshots require capture.']},null,2)+'\n');
if(mode==='release'){
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const items=records.map(p=>'<li><a href="'+esc(p.url)+'">'+esc(p.title)+'</a> <small>'+esc(p.merged_at.slice(0,10))+'</small></li>').join('');
 await fs.mkdir('docs/wrapped/drafts',{recursive:true});
 await fs.writeFile('docs/wrapped/drafts/'+target+'.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TOL Wrapped '+target+' draft</title><link rel="stylesheet" href="https://theorthodoxlens.org/styles.css"><main class="container"><p class="eyebrow">Editorial draft · not published</p><h1>The Orthodox Lens · Wrapped '+target+'</h1><p>'+records.length+' merged pull requests in the recorded period.</p><h2>Development milestones</h2><ol>'+items+'</ol><p>Verify public deployment, curate design and feature highlights, add approved aggregate metrics and transform into the interactive annual edition before publication.</p></main></html>');
}
