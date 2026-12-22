import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));

function runNode(args){
  const result=spawnSync(process.execPath,args,{cwd:root,stdio:'inherit'});
  if(result.error)throw result.error;
  if(result.status!==0)throw new Error(`Node command failed with exit code ${result.status}.`);
}

function git(args,capture=false){
  const result=spawnSync('git',args,{cwd:root,encoding:'utf8',stdio:capture?['ignore','pipe','inherit']:'inherit'});
  if(result.error)throw result.error;
  if(result.status!==0)throw new Error(`git ${args.join(' ')} failed with exit code ${result.status}.`);
  return capture?result.stdout.trim():'';
}

const branch=git(['branch','--show-current'],true);
if(branch!=='main')throw new Error(`Deploy only runs from main; current branch is "${branch||'(detached)'}".`);

const remote=git(['remote','get-url','origin'],true);
if(!/(?:github\.com[:/]skillkoder\/fabric-training)(?:\.git)?$/i.test(remote)){
  throw new Error(`Unexpected origin remote "${remote}". Expected skillkoder/fabric-training.`);
}

const initialChanges=git(['status','--porcelain=v1','--untracked-files=all'],true).split(/\r?\n/).filter(Boolean);
const unexpectedUntracked=initialChanges
  .filter(change=>change.slice(0,2)==='??')
  .map(change=>change.slice(3))
  .filter(file=>file!=='deploy.js'&&!file.startsWith(`dist${path.sep}`)&&!file.startsWith('dist/'));
if(unexpectedUntracked.length){
  throw new Error(`Commit or remove untracked files before deploying:\n${unexpectedUntracked.join('\n')}`);
}

git(['fetch','origin','main','--quiet']);
const [,behind]=git(['rev-list','--left-right','--count','HEAD...origin/main'],true)
  .split(/\s+/).map(Number);
if(behind>0)throw new Error('Local main is behind origin/main. Pull the latest changes before deploying.');

runNode(['build.js']);
fs.copyFileSync(path.join(root,'CNAME'),path.join(root,'dist','CNAME'));
runNode(['--test','tests/site.test.js']);

if(process.argv.includes('--dry-run')){
  console.log('Dry run passed. No files were staged, committed or pushed.');
  process.exit(0);
}

git(['add','-u']);
git(['add','-A','--','deploy.js','dist']);

const stagedFiles=git(['diff','--cached','--name-only'],true).split(/\r?\n/).filter(Boolean);
const unsafeFiles=stagedFiles.filter(file=>/^\.env(?:$|\.(?!example$))/i.test(file));
if(unsafeFiles.length){
  throw new Error(`Refusing to deploy environment files: ${unsafeFiles.join(', ')}`);
}

if(stagedFiles.length){
  git([
    'commit',
    '-m','Deploy website via npm run deploy',
    '-m','Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>'
  ]);
}else{
  git([
    'commit',
    '--allow-empty',
    '-m','Deploy website via npm run deploy',
    '-m','Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>'
  ]);
}

git(['push','origin','main']);
console.log('Pushed main. GitHub Actions will build and deploy the site to GitHub Pages.');
