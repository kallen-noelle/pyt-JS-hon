# Py2JS Compiler

一个将类 Python 语法转换为 JavaScript 的编译器。该项目旨在提供一种语法层面的转换，保留 JavaScript 的内置对象和特性。

### 语言设计原则

1. **语法层面采用 Python 风格** - 使用缩进、`def`、`class`、`if` 等 Python 语法
2. **保留 JS 特有特性** - 如对象字面量末尾逗号、`async/await` 等
3. **关键字转义** - JS 关键字作为变量名时自动转义（如 `function` → `def`）

   <br />

## 功能特点

### 支持的语法特性

| 特性         | Python 风格语法       | 生成的 JavaScript             |
| ---------- | ----------------- | -------------------------- |
| 变量声明       | `a = 1`           | `let a = 1`                |
| 多变量赋值      | `a, b = 1, 2`     | `let [a, b] = [1, 2]`      |
| 异步函数       | `async def fn():` | `async function fn() {}`   |
| await 表达式  | `await fetch()`   | `await fetch()`            |
| 类定义        | `class Foo:`      | `class Foo {}`             |
| 类继承        | `class Bar(Foo):` | `class Bar extends Foo {}` |
| Lambda 表达式 | `lambda x: x*x`   | `(x) => (x * x)`           |
| 条件表达式      | `x if a else b`   | `(a) ? x : b`              |
| 打印输出       | `print(x)`        | `console.log(x)`           |

## 安装

```bash
pnpm install
```

## 使用方法

### 编译单个文件

```bash
npx ts-node src/index.ts <input.py> <output.js>
```

### 示例

输入文件 `examples/test.py`:

```python
async def fetch_data(url):
    return {"url": url, "status": "ok"}

async def main():
    data = await fetch_data("http://example.com")
    print(data["status"])

a, b, c = 1, 2, 3
```

生成的 JavaScript:

```javascript
async function fetch_data(url) {
    return {"url": url, "status": "ok"};
}

async function main() {
    let data = await fetch_data("http://example.com");
    console.log(data["status"]);
}

let [a, b, c] = [1, 2, 3];
```

## 项目结构

```
.
├── src/                 # 源代码目录
│   ├── token.ts        # Token 类型定义
│   ├── lexer.ts        # 词法分析器
│   ├── parser.ts       # 语法分析器（AST 构建）
│   ├── generator.ts    # 代码生成器
│   ├── ast.ts          # AST 类型定义
│   └── index.ts        # 主入口文件
├── examples/           # 示例文件
│   ├── test.py         # 综合测试用例
│   ├── class-test.py   # 类定义测试
│   └── ...
├── package.json        # 项目配置
├── tsconfig.json       # TypeScript 配置
├── SPEC.md             # 语言规范
└── MAPPING.md          # 语法映射说明
```

## 支持的字面量类型

| Python 风格        | JavaScript       |
| ---------------- | ---------------- |
| `42`             | `42`             |
| `3.14`           | `3.14`           |
| `"hello"`        | `"hello"`        |
| `True`           | `true`           |
| `False`          | `false`          |
| `None`           | `null`           |
| `[1, 2, 3]`      | `[1, 2, 3]`      |
| `{key: "value"}` | `{key: "value"}` |

## 关键字转义规则

当使用 JavaScript 关键字作为变量名时，编译器会自动转义：

| Python 变量名 | JavaScript 变量名 |
| ---------- | -------------- |
| `function` | `def`          |
| `var`      | `var_`         |
| `let`      | `let_`         |
| `const`    | `const_`       |

## 编译错误处理

编译器具有错误恢复机制：

- 遇到错误语句时会跳过并继续解析后续代码
- 编译失败时仍会输出已成功编译的部分
- 错误信息会显示在控制台

## 开发

```bash
# 安装依赖
pnpm install

# 开发模式
pnpm run dev

# 编译 TypeScript
pnpm run build

# 运行测试
pnpm test
```

## 许可证

MIT License
