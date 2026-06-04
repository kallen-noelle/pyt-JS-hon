# PyScript Demo App

这是一个演示如何使用 `py-style-js` 编译器的示例项目。

## 📦 项目结构

```
demo-app/
├── src/              # PyScript 源代码
│   ├── simple.py    # 简单示例
│   └── app.py       # 完整示例
├── dist/             # 编译后的 JavaScript
│   ├── simple.js
│   └── app.js
├── compile.js        # 编译脚本
└── package.json      # 项目配置
```

## 🚀 使用方法

### 1. 编译 PyScript 代码

```bash
node compile.js
```

这会将 `src/simple.py` 编译成 `dist/simple.js`

### 2. 运行编译后的 JavaScript

```bash
node dist/simple.js
```

## 📝 示例代码

### 简单示例 (src/simple.py)

```python
# PyScript 简单示例

# 基本数据类型
let message = "Hello from PyScript!"
let number = 42

# 函数定义
def greet(name):
    return "Hello, " + name + "!"

# 异步函数
async def async_greet(name):
    return "Async Hello, " + name + "!"

# 主程序
async def main():
    print(message)
    print("Number: " + str(number))
    print(greet("Alice"))
    
    let result = await async_greet("Bob")
    print(result)
    
    print("PyScript works!")

main()
```

### 编译后的 JavaScript (dist/simple.js)

```javascript
// PyScript 简单示例
// 基本数据类型
let message = "Hello from PyScript!";
let number = 42;

// 函数定义
function greet(name) {
    return (("Hello, " + name) + "!");
}

async function async_greet(name) {
    return (("Async Hello, " + name) + "!");
}

async function main() {
    console.log(message);
    console.log("Number: " + str(number));
    console.log(greet("Alice"));
    
    let result = await async_greet("Bob");
    console.log(result);
    console.log("PyScript works!");
}

main();
```

## 🎯 PyScript 特性

### 1. Python 风格的语法
- 使用 `def` 定义函数
- 使用缩进表示代码块
- 使用 `print()` 输出

### 2. JavaScript 的字面量
- 对象字面量：`{key: value}`
- 数组字面量：`[1, 2, 3]`
- 支持末尾逗号

### 3. 异步编程
- `async def` 定义异步函数
- `await` 表达式

### 4. 多变量赋值
```python
let x, y, z = 1, 2, 3
```

### 5. 类和继承
```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def introduce(self):
        return "Hi, I'm " + self.name

class Student extends Person:
    def __init__(self, name, age, grade):
        self.name = name
        self.age = age
        self.grade = grade
```

## 📦 安装依赖

```bash
pnpm install
```

这会安装 `py-style-js` 编译器。

## 🔧 自定义编译

编辑 `compile.js` 文件来编译不同的源文件：

```javascript
const source = readFileSync('src/your-file.py', 'utf-8');
const jsCode = compile(source);
writeFileSync('dist/your-file.js', jsCode);
```

## ⚠️ 注意事项

1. **关键字处理**: 避免使用 JavaScript 关键字作为变量名（如 `function`, `let`, `const` 等）

2. **类型注解**: PyScript 支持类型注解，但编译后不会保留

3. **内置对象**: 使用 JavaScript 的内置对象（如 `console`, `Math` 等）

4. **异步函数**: 顶层的 `await` 需要在异步上下文中使用

## 🎓 学习资源

- [PyScript npm 包](https://www.npmjs.com/package/py-style-js)
- [项目 README](../README.md)
- [更多示例](../examples/)

## 📄 License

MIT
