export function getCommonEditorOptions() {
  return {
    fontSize: 14,
    fontFamily: "'SF Mono', 'Menlo', 'Monaco', 'Courier New', monospace",
    minimap: { enabled: false },
    wordWrap: 'on' as const,
    scrollBeyondLastLine: false,
    automaticLayout: true,
    lineNumbers: 'on' as const,
    lineNumbersMinChars: 3,
    renderLineHighlight: 'all' as const,
    // 失焦后仍保留当前行高亮：编辑页的常态是点一下工具栏或预览再回来，
    // 只在 focus 时才亮的话，一失焦就"不知道自己在哪一行"。
    renderLineHighlightOnlyWhenFocus: false,
    // 1px 的默认光标在 14px 等宽字里容易被当成竖线分隔符，加宽到 2px 并平滑移动
    cursorWidth: 2,
    cursorSmoothCaretAnimation: 'on' as const,
    // smooth 闪烁会把光标透明度淡到 0（monaco-cursor-smooth 关键帧），浅色底上等于半个周期看不见；
    // 写作场景宁可不闪，常亮才能一眼找到插入点
    cursorBlinking: 'solid' as const,
    scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 },
    padding: { top: 12 },
    tabSize: 4,
    // Chrome/Edge 下 monaco-editor 0.58 默认把输入接到 EditContext API（`editContext`
    // 默认 true）。Windows 输入法（微软拼音等）的候选框依赖它上报的字符边界，这条新输入
    // 路径上"候选框不跟随光标 / 不弹出"是已知问题。退回隐藏 textarea 的输入路径，让候选框、
    // 上屏、Esc 取消都回到浏览器原生行为——那是 Monaco 用了十年的默认实现。
    editContext: false,
  };
}
