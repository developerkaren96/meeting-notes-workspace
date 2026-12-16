export type Cue = { start: number; speaker: string; text: string };
export function timestamp(seconds: number): string {
  const n = Math.max(0, Math.floor(seconds));
  return String(Math.floor(n/60)).padStart(2,'0') + ':' + String(n%60).padStart(2,'0');
}
export function actionItems(cues: Cue[]): string[] {
  return cues.filter(c => /\b(todo|action|please|will|follow up)\b/i.test(c.text)).map(c => c.text);
}
export function markdown(title: string, notes: string, actions: string[]): string {
  return '# ' + title.trim() + '\n\n## Notes\n\n' + notes.trim() + '\n\n## Actions\n\n' + actions.map(a=>'- [ ] '+a).join('\n') + '\n';
}

