import './style.css';
import * as core from './core.js';

const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = '<header><div class="top"><span class="mark" aria-hidden="true">P</span><strong>Meeting Notes Workspace</strong><span class="tag">Portfolio lab</span></div></header><main class="page"><div class="intro"><div class="eyebrow">Interactive project</div><h1>Meeting Notes Workspace</h1><p>Turn timestamped meeting transcripts into editable notes and action items.</p></div><div id="workspace"></div></main>';
const workspace = document.querySelector<HTMLDivElement>('#workspace')!;
const view = (html: string) => { workspace.innerHTML = html; };
const el = <T extends Element = HTMLElement>(selector: string) => workspace.querySelector<T>(selector)!;
const esc = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const download = (name: string, data: BlobPart, type: string) => {
  const url = URL.createObjectURL(new Blob([data], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const cues: core.Cue[] = [
  {start:0,speaker:'Maya',text:'Today we are reviewing the onboarding flow.'},
  {start:32,speaker:'Alex',text:'The first screen needs a clearer permission prompt.'},
  {start:68,speaker:'Maya',text:'Please update the copy by Thursday.'},
  {start:105,speaker:'Alex',text:'I will test the keyboard navigation.'}
];
view('<div class="split"><section class="panel stack"><div class="row between"><h2>Meeting transcript</h2><span class="pill">4 cues</span></div><div id="cues"></div><p class="status" id="selected" role="status">Select a timestamp to inspect a cue.</p></section><section class="panel stack"><h2>Meeting notes</h2><label class="field">Title<input id="title" value="Onboarding review"></label><label class="field">Notes<textarea id="notes" rows="5">Review permission copy and keyboard accessibility.</textarea></label><h3>Action items</h3><div id="actions" class="stack"></div><button class="primary" id="export">Export Markdown</button></section></div>');
el('#cues').innerHTML = cues.map((c,i)=>'<div class="item stack"><div class="row"><button data-cue="'+i+'">'+core.timestamp(c.start)+'</button><strong>'+esc(c.speaker)+'</strong></div><p>'+esc(c.text)+'</p></div>').join('');
workspace.querySelectorAll<HTMLButtonElement>('[data-cue]').forEach(b=>b.onclick=()=>{
  const c=cues[Number(b.dataset.cue)]; el('#selected').textContent='Selected '+core.timestamp(c.start)+' · '+c.speaker;
  workspace.querySelectorAll('[data-cue]').forEach(x=>x.removeAttribute('aria-current')); b.setAttribute('aria-current','true');
});
el('#actions').innerHTML = core.actionItems(cues).map(a=>'<label class="row"><input type="checkbox" checked value="'+esc(a)+'">'+esc(a)+'</label>').join('');
el('#export').onclick=()=>{
  const actions=[...workspace.querySelectorAll<HTMLInputElement>('#actions input:checked')].map(x=>x.value);
  download('meeting-notes.md',core.markdown(el<HTMLInputElement>('#title').value,el<HTMLTextAreaElement>('#notes').value,actions),'text/markdown');
};

