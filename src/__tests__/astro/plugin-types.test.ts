import { execFileSync } from 'node:child_process';
import { test } from 'vitest';

// 模块增强会影响整个 TS 编译项目，单独编译消费端示例，避免污染其他测试的星盘类型。
test('插件模块增强支持跨文件调用和显式泛型', () => {
  execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', 'scripts/tests/plugin-types'], {
    stdio: 'inherit',
  });
}, 30000);
