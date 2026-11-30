// monaco-editor 0.58 起 package.json 加了 exports 映射（./* → ./esm/vs/*.js），
// 旧的 `monaco-editor/esm/vs/...` 深路径会被拼成 esm/vs/esm/vs/... 而解析失败；
// 新写法去掉 esm/vs 前缀，交给 exports 映射补全。
import EditorWorker from 'monaco-editor/editor/editor.worker?worker';
import JsonWorker from 'monaco-editor/language/json/json.worker?worker';
import CssWorker from 'monaco-editor/language/css/css.worker?worker';
import HtmlWorker from 'monaco-editor/language/html/html.worker?worker';
import TsWorker from 'monaco-editor/language/typescript/ts.worker?worker';

let monacoWorkersSetup = false;

export function setupMonacoWorkers() {
  if (monacoWorkersSetup) return;
  monacoWorkersSetup = true;

  self.MonacoEnvironment = {
    getWorker(_: unknown, label: string) {
      if (label === 'json') return new JsonWorker();
      if (label === 'css' || label === 'scss' || label === 'less') return new CssWorker();
      if (label === 'html' || label === 'handlebars' || label === 'razor') return new HtmlWorker();
      if (label === 'typescript' || label === 'javascript') return new TsWorker();
      return new EditorWorker();
    },
  };
}
