# Pys 语言项目规格书

**项目名称**：Pys\
**项目定位**：JavaScript 语法改良版，借鉴 Python 风格\
**版本**：v1.0.0\
**作者**：开发者\
**创建日期**：2026-05-31\
**文档状态**：正式版

***

## 1. 项目概述

### 1.1 项目背景

JavaScript 是现代 Web 开发的核心语言，但它的语法有时不够简洁优雅。Python 以其简洁易读的语法著称。本项目旨在创建一个**借鉴 Python 风格的 JavaScript 语法改良版语言 Pys**，保留 JavaScript 的强大能力，同时提供更简洁、更 Python 化的语法体验。

npx ts-node src/index.ts examples/final-test.py examples/final-test.js 2>&1 | Select-Object -Last 10

npx ts-node src/index.ts examples/simple\_debug.py examples/final-test.js 2>&1 | Select-Object -Last 10

### 1.2 项目目标

**核心目标**：

- 提供简洁的 Python 风格语法
- 实现 Python 语法到 JavaScript 的词法映射
- 支持两种运行模式：独立运行时 + 编译为标准 JS
- 尽量保持与现有 JavaScript 生态的兼容性

**设计理念**：

- **简洁优先**：减少冗余语法，让代码更易读
- **词法映射**：通过语法映射实现 Python 风格，无需运行 Python 解释器
- **实用主义**：必要时接受 breaking changes 以获得更好的语法体验

### 1.3 项目定位

**目标用户**：

- 有 Python 基础的开发者，希望用熟悉的语法写 JavaScript
- 追求代码简洁性的 JavaScript 开发者
- 想要学习编程语言设计的开发者

**使用场景**：

- 前端开发（浏览器）
- 后端开发（Node.js）
- 全栈开发
- 快速原型开发

***

## 2. 核心特性

### 2.1 语法简化（Simplified Syntax）

#### 2.1.1 去除分号

**Pys**：

```python
x = 10
y = "hello"
print(x)
```

**JavaScript**：

```javascript
x = 10;
y = "hello";
console.log(x);
```

#### 2.1.2 缩进定义代码块（沿用 Python 风格）

**Pys**：

```python
if x > 10:
    print("x is greater than 10")
    if x > 20:
        print("x is very large")
else:
    print("x is not greater than 10")
```

**JavaScript**：

```javascript
if (x > 10) {
    console.log("x is greater than 10");
    if (x > 20) {
        console.log("x is very large");
    }
} else {
    console.log("x is not greater than 10");
}
```

#### 2.1.3 函数定义（def 关键字）

**Pys**：

```python
def greet(name):
    return "Hello, " + name

def add(a, b):
    return a + b
```

**JavaScript**：

```javascript
function greet(name) {
    return "Hello, " + name;
}
function add(a, b) {
    return a + b;
}
```

#### 2.1.4 条件表达式（简洁化）

**Pys**：

```python
result = "yes" if x > 0 else "no"
```

**JavaScript**：

```javascript
result = x > 0 ? "yes" : "no";
```

***

### 2.2 词法映射（Lexical Mapping）

#### 2.2.1 关键字映射

| Pys 关键字         | JavaScript 等价     | 说明   | 类型                  |
| --------------- | ----------------- | ---- | ------------------- |
| `def`           | `function`        | 函数定义 | 关键字映射               |
| `print()`       | `console.log()`   | 打印输出 | **Breaking Change** |
| `and`           | `&&`              | 逻辑与  | 关键字映射               |
| `or`            | `\|\|`            | 逻辑或  | 关键字映射               |
| `not`           | `!`               | 逻辑非  | 关键字映射               |
| `elif`          | `} else if`       | 条件分支 | 关键字映射               |
| `True`          | `true`            | 布尔真  | 大小写映射               |
| `False`         | `false`           | 布尔假  | 大小写映射               |
| `None`          | `null`            | 空值   | 关键字映射               |
| `in`            | `in`              | 成员检查 | 保留                  |
| `for x in iter` | `for (x of iter)` | 迭代循环 | 见下文                 |

#### 2.2.2 print 到 console.log（Breaking Change）

**说明**：这是**有意的 breaking change**，因为 `print` 更简洁直观。

**Pys**：

```python
name = "Alice"
age = 30
print("Hello")
print("Name:", name)
print("Age:", age)
print(1, 2, 3)
```

**JavaScript**：

```javascript
name = "Alice";
age = 30;
console.log("Hello");
console.log("Name:", name);
console.log("Age:", age);
console.log(1, 2, 3);
```

**实现说明**：直接将 `print()` 函数调用转换为 `console.log()`，参数直接传递。

#### 2.2.3 条件语句映射

**Pys 语法**：

```python
if x > 10:
    print("x is greater than 10")
elif x == 10:
    print("x is equal to 10")
else:
    print("x is less than 10")
```

**JavaScript 等价**：

```javascript
if (x > 10) {
    console.log("x is greater than 10");
} else if (x == 10) {
    console.log("x is equal to 10");
} else {
    console.log("x is less than 10");
}
```

**映射规则**：

- `if condition:` → `if (condition) {`
- `elif condition:` → `} else if (condition) {`
- `else:` → `} else {`

#### 2.2.4 循环语句映射

**Pys 语法**：

```python
# 普通循环
for i in [1, 2, 3, 4, 5]:
    print(i)

# 遍历字符串
for char in "hello":
    print(char)

# while 循环
count = 0
while count < 5:
    print(count)
    count = count + 1
```

**JavaScript 等价**：

```javascript
// 普通循环
for (const i of [1, 2, 3, 4, 5]) {
    console.log(i);
}

// 遍历字符串
for (const char of "hello") {
    console.log(char);
}

// while 循环
count = 0;
while (count < 5) {
    console.log(count);
    count = count + 1;
}
```

**映射规则**：

- `for x in iterable:` → `for (const x of iterable) {`

**重要说明**：这是 **Breaking Change**，因为 JavaScript 的 `for...in` 与 Python 的语义不同：

- Python `for x in iter`：迭代可迭代对象
- JavaScript `for (x in obj)`：遍历对象的可枚举属性

**实现说明**：Pys 统一使用 `for...of` 语义，与 Python 的 `for...in` 一致。

#### 2.2.5 逻辑运算符映射

**Pys 语法**：

```python
if x > 0 and x < 10:
    print("x is between 0 and 10")

if is_admin or is_superuser:
    print("Access granted")

if not is_guest:
    print("Welcome!")
```

**JavaScript 等价**：

```javascript
if (x > 0 && x < 10) {
    console.log("x is between 0 and 10");
}

if (is_admin || is_superuser) {
    console.log("Access granted");
}

if (!is_guest) {
    console.log("Welcome!");
}
```

**映射规则**：

- `and` → `&&`
- `or` → `||`
- `not` → `!`

***

### 2.3 Breaking Changes 说明

### 2.3.1 什么是 Breaking Changes？

Breaking Changes 是指语言的**不兼容变更**，即 Pys 的某些语法与标准 JavaScript 不完全兼容。这些变更是有意设计的，目的是提供更好的语法体验。

### 2.3.2 已确认的 Breaking Changes

| 变更项    | Pys             | JavaScript        | 原因                    |
| ------ | --------------- | ----------------- | --------------------- |
| 打印函数   | `print()`       | `console.log()`   | 更简洁直观                 |
| 逻辑运算符  | `and/or/not`    | `&&/\|\|//!`      | 更符合英语习惯               |
| 相等判断   | `==`            | `===`             | Pys 的 `==` 自动转为 `===` |
| for 循环 | `for x in iter` | `for (x of iter)` | 统一迭代语义                |

### 2.3.3 兼容性策略

**原则**：尽量兼容，但必要时接受 breaking changes。

- ✅ **保留 JavaScript 原生特性**：箭头函数、模板字符串、类、模块等
- ✅ **兼容现有 JavaScript 库**：可以直接使用 npm 包
- ⚠️ **语法简化**：接受必要的 breaking changes
- ❌ **不支持 Python 运行时特性**：如 `__next__` 迭代器协议等

***

## 3. 语言规格

### 3.1 保留关键字

```
and       del       from      not       while
as        elif      global    or        with
assert    else      if        pass      yield
break     except    import    print
class     exec      in        raise
continue  finally   is        return
def       for       lambda    try
```

### 3.2 数据类型

Pys 支持 JavaScript 的所有数据类型：

| 类型  | 示例                             | 说明        |
| --- | ------------------------------ | --------- |
| 数字  | `42`, `3.14`, `0xFF`           | 整数和浮点数    |
| 字符串 | `"hello"`, `'world'`           | 支持单双引号    |
| 布尔值 | `True`, `False`                | 注意大写      |
| 空值  | `None`                         | 转为 `null` |
| 数组  | `[1, 2, 3]`                    | 与 JS 相同   |
| 对象  | `{name: "Alice", age: 30}`     | 与 JS 相同   |
| 函数  | `function(x) { return x * 2 }` | 与 JS 相同   |

### 3.3 运算符

**算术运算符**：`+`, `-`, `*`, `/`, `%`, `**`\
**比较运算符**：`==`, `!=`, `<`, `>`, `<=`, `>=`, `in`\
**逻辑运算符**：`and`, `or`, `not`（对应 `&&`, `||`, `!`）\
**位运算符**：`&`, `|`, `^`, `~`, `<<`, `>>`

### 3.4 缩进规则

采用与 Python 相同的缩进规则：

- 使用**空格**或**制表符**缩进
- 缩进深度必须是**一致的**
- 推荐使用 **4 个空格**
- 缩进用于定义代码块（函数体、条件语句、循环等）

***

## 4. 运行模式

### 4.1 编译模式（编译为 JavaScript）

**流程**：

```
Pys 源码 (.pys) → 编译器 → JavaScript (.js) → Node.js/浏览器
```

**使用方式**：

```powershell
pys compile input.pys -o output.js
# 或
npx ts-node src/index.ts input.pys
```

**适用场景**：

- 生产环境部署
- 与现有 JavaScript 项目集成
- 需要混淆和压缩

### 4.2 解释模式（独立运行时）

**流程**：

```
Pys 源码 (.pys) → 解释器 → JavaScript 引擎 → 执行
```

**使用方式**：

```powershell
pys run input.pys
```

**适用场景**：

- 快速开发和调试
- 教学和实验
- 脚本自动化

### 4.3 两种模式的对比

| 特性   | 编译模式           | 解释模式  |
| ---- | -------------- | ----- |
| 启动速度 | 首次编译慢，后续快      | 即时执行  |
| 输出文件 | 生成 .js 文件      | 不生成文件 |
| 性能   | 优化后的代码         | 标准性能  |
| 调试   | 需映射 source map | 原生支持  |
| 部署   | 部署编译后的 JS      | 需要运行时 |

***

## 5. 编译器架构

### 5.1 编译流程

```
源码 (Pys) → 词法分析 (Lexer) → Token 流 → 语法分析 (Parser) → AST → 代码生成 (Generator) → JavaScript
```

### 5.2 核心模块

- **Lexer**（词法分析器）：将源码转换为 Token 流
- **Parser**（语法分析器）：将 Token 流构建为 AST
- **Generator**（代码生成器）：将 AST 转换为 JavaScript 代码

### 5.3 文件结构

```
src/
├── token.ts      # Token 类型定义
├── lexer.ts      # 词法分析器
├── parser.ts     # 语法分析器
├── generator.ts  # 代码生成器
└── index.ts      # 主入口
```

***

## 6. 使用示例

### 6.1 Hello World

**Pys**：

```python
print("Hello, World!")
```

**JavaScript**：

```javascript
console.log("Hello, World!");
```

### 6.2 变量和函数

**Pys**：

```python
def add(a, b):
    return a + b

x = 10
y = 20
result = add(x, y)
print(result)
```

**JavaScript**：

```javascript
function add(a, b) {
    return a + b;
}
x = 10;
y = 20;
result = add(x, y);
console.log(result);
```

### 6.3 条件判断

**Pys**：

```python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"

print("Grade:", grade)
```

**JavaScript**：

```javascript
score = 85;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else {
    grade = "D";
}
console.log("Grade:", grade);
```

### 6.4 循环

**Pys**：

```python
# 打印 1 到 5
for i in [1, 2, 3, 4, 5]:
    print(i)

# 计算累加和
sum = 0
n = 10
for j in range(1, n + 1):
    sum = sum + j

print("Sum:", sum)
```

**JavaScript**：

```javascript
// 打印 1 到 5
for (const i of [1, 2, 3, 4, 5]) {
    console.log(i);
}

// 计算累加和
sum = 0;
n = 10;
for (const j of range(1, n + 1)) {
    sum = sum + j;
}
console.log("Sum:", sum);
```

### 6.5 数组操作

**Pys**：

```python
numbers = [1, 2, 3, 4, 5]

# 遍历数组
for num in numbers:
    print(num)

# 数组长度
print(len(numbers))

# 添加元素
numbers.append(6)
print(numbers)
```

**JavaScript**：

```javascript
numbers = [1, 2, 3, 4, 5];

// 遍历数组
for (const num of numbers) {
    console.log(num);
}

// 数组长度
console.log(numbers.length);

// 添加元素
numbers.push(6);
console.log(numbers);
```

***

## 7. 未来规划

### 7.1 短期目标（v1.0）

- [x] 完成核心编译器架构
- [x] 支持基础语法（变量、函数、条件、循环）
- [x] 实现 Python 到 JavaScript 的词法映射
- [x] 提供 CLI 工具
- [x] 完善文档和示例

### 7.2 中期目标（v1.1 - v1.5）

- [ ] 支持类和对象（class 关键字）
- [ ] 支持模块导入（import/export）
- [ ] 支持箭头函数（=>）
- [ ] 实现解释模式
- [ ] 添加类型注解支持（TypeScript-like）
- [ ] 提供 IDE 插件（VS Code）

### 7.3 长期目标（v2.0+）

- [ ] 内置数据结构（列表推导式、字典等）
- [ ] 异步编程支持（async/await）
- [ ] 错误处理增强
- [ ] 性能优化
- [ ] 生态建设（包管理器、框架等）

***

## 8. 附录

### 8.1 术语表

| 术语                  | 说明                          |
| ------------------- | --------------------------- |
| **Lexer**           | 词法分析器，负责将源码拆分成 Token        |
| **Parser**          | 语法分析器，负责将 Token 构建为 AST     |
| **Generator**       | 代码生成器，负责将 AST 转换为目标代码       |
| **AST**             | 抽象语法树（Abstract Syntax Tree） |
| **Token**           | 词法单元，是代码的最小语义单位             |
| **Breaking Change** | 不兼容变更                       |
| **词法映射**            | 不同语言间的语法对应关系                |

### 8.2 参考资料

- [JavaScript 官方文档](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)
- [Python 官方文档](https://docs.python.org/zh-cn/3/)
- [TypeScript 官方文档](https://www.typescriptlang.org/zh/)

***

**文档版本**：v1.0\
**最后更新**：2026-05-31\
**维护者**：开发者

##

## 1. 概述

### 1.1. 其他实现

### 1.2. 标注

## 2. 词法分析

### 2.1. 行结构

### 2.2. 其他标记

### 2.3. 名称（标识符和关键字）

### 2.4. 字面量

### 2.5. 字符串与字节串字面量

### 2.6. 数值字面量

### 2.7. 运算符与定界符

## 3. 数据模型

### 3.1. 对象、值与类型

### 3.2. 标准类型层级结构

### 3.3. 特殊方法名称

### 3.4. 协程

## 4. 执行模型

### 4.1. 程序的结构

### 4.2. 命名与绑定

### 4.3. 异常

### 4.4. 运行时组件

## 5. 导入系统

### 5.1. importlib

### 5.2. 包

### 5.3. 搜索

### 5.4. 加载

### 5.5. 基于路径的查找器

### 5.6. 替换标准导入系统

### 5.7. 包相对导入

### 5.8. 有关 __main__ 的特殊事项

### 5.9. 参考文献

## 6. 表达式

### 6.1. 算术转换

### 6.2. 原子

### 6.3. 原型

### 6.4. await 表达式

### 6.5. 幂运算符

### 6.6. 一元算术和位运算

### 6.7. 二元算术运算符

### 6.8. 移位运算

### 6.9. 二元位运算

### 6.10. 比较运算

### 6.11. 布尔运算

### 6.12. 赋值表达式

### 6.13. 条件表达式

### 6.14. lambda 表达式

### 6.15. 表达式列表

### 6.16. 求值顺序

### 6.17. 运算符优先级

## 7. 简单语句

### 7.1. 表达式语句

### 7.2. 赋值语句

### 7.3. assert 语句

### 7.4. pass 语句

### 7.5. del 语句

### 7.6. return 语句

### 7.7. yield 语句

### 7.8. raise 语句

### 7.9. break 语句

### 7.10. continue 语句

### 7.11. import 语句

### 7.12. global 语句

### 7.13. nonlocal 语句

### 7.14. type 语句

## 8. 复合语句

### 8.1. if 语句

### 8.2. while 语句

### 8.3. for 语句

### 8.4. try 语句

### 8.5. with 语句

### 8.6. match 语句

### 8.7. 函数定义

### 8.8. 类定义

### 8.9. 协程

### 8.10. 类型形参列表

### 8.11. 标注
