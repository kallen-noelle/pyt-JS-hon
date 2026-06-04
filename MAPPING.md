# Pys 语法映射文档

**文档版本**：v1.0  
**最后更新**：2026-05-31  
**适用版本**：Pys v1.0.0  

---

## 1. 概述

### 1.1 映射分类

Pys 通过**词法映射**将 Python 风格的语法转换为标准 JavaScript。映射分为三类：

| 类型 | 说明 | 示例 |
|------|------|------|
| **关键字映射** | 直接替换关键字 | `def` → `function` |
| **语法结构映射** | 转换语法结构 | `if cond: suite` → `if (cond) {suite}` |
| **Breaking Changes** | 有意的不兼容变更 | `print()` → `console.log()` |


## 2. 基础语句映射

### 2.1 变量定义语句

`variable = value` → `let variable = value`

**Pys 语法**：
```python
a = 1
name = "Alice"
```

**JavaScript 等价**：
```javascript
let a = 1;
let name = "Alice";
```

**映射规则**：
1. 定义语句添加 `let` 关键字
2. 末尾自动添加 `;`

---

### 2.2 变量赋值语句

`variable = value` → `variable = value`

**Pys 语法**：
```python
variable = value
x = 10
```

**JavaScript 等价**：
```javascript
variable = value;
x = 10;
```

**映射规则**：
1. 赋值语句保持不变
2. 末尾自动添加 `;`

---

## 3. 函数映射

### 3.1 函数定义语句

`def function_name(params):` → `function function_name(params)`

**Pys 语法**：
```python
def greet(name):
    return "Hello, " + name

def add(a, b):
    return a + b
```

**JavaScript 等价**：
```javascript
function greet(name) {
    return "Hello, " + name;
}

function add(a, b) {
    return a + b;
}
```

**映射规则**：
1. `def` → `function`
2. 参数列表保持不变
3. `:` → `{`
4. 函数体末尾自动添加 `}`
5. 每行语句末尾添加 `;`

---

### 3.2 返回语句

`return expression` → `return expression`

**Pys 语法**：
```python
return x
return a + b
return None
```

**JavaScript 等价**：
```javascript
return x;
return a + b;
return null;
```

**映射规则**：
1. `return` 关键字保持不变
2. 末尾自动添加 `;`

---

### 3.3 匿名函数（Lambda）

`lambda params: expression` → `(params) => expression`

**Pys 语法**：
```python
double = lambda x: x * 2
add = lambda a, b: a + b
```

**JavaScript 等价**：
```javascript
double = (x) => x * 2;
add = (a, b) => a + b;
```

**映射规则**：
1. `lambda` → 箭头函数 `=>`
2. 参数需要用括号包裹
3. 末尾自动添加 `;`

---

## 4. 条件语句映射

### 4.1 if 语句

`if condition:` → `if (condition) {`

**Pys 语法**：
```python
if x > 10:
    print("x is greater than 10")
```

**JavaScript 等价**：
```javascript
if (x > 10) {
    console.log("x is greater than 10");
}
```

**映射规则**：
1. `if condition:` → `if (condition) {`
2. 条件表达式需要用括号包裹
3. 代码块末尾自动添加 `}`

---

### 4.2 elif 语句

`elif condition:` → `} else if (condition) {`

**Pys 语法**：
```python
if x > 10:
    print("Greater")
elif x == 10:
    print("Equal")
```

**JavaScript 等价**：
```javascript
if (x > 10) {
    console.log("Greater");
} else if (x == 10) {
    console.log("Equal");
}
```

**映射规则**：
1. `elif condition:` → `} else if (condition) {`
2. 条件表达式需要用括号包裹
3. 关闭前一个代码块并开启新代码块

---

### 4.3 else 语句

`else:` → `} else {`

**Pys 语法**：
```python
if x > 10:
    print("Greater")
else:
    print("Less or equal")
```

**JavaScript 等价**：
```javascript
if (x > 10) {
    console.log("Greater");
} else {
    console.log("Less or equal");
}
```

**映射规则**：
1. `else:` → `} else {`
2. 关闭前一个代码块并开启新代码块
3. 末尾自动添加 `}`

---

### 4.4 条件表达式（三元运算符）

`value_if_true if condition else value_if_false` → `condition ? value_if_true : value_if_false`

**Pys 语法**：
```python
result = "yes" if x > 0 else "no"
grade = "Pass" if score >= 60 else "Fail"
```

**JavaScript 等价**：
```javascript
result = x > 0 ? "yes" : "no";
grade = score >= 60 ? "Pass" : "Fail";
```

**映射规则**：
1. 条件移到最前面
2. 使用 `? :` 三元运算符语法
3. 末尾自动添加 `;`

---

## 5. 循环语句映射

### 5.1 for-in 循环

`for variable in iterable:` → `for (const variable of iterable) {`

**Pys 语法**：
```python
for i in [1, 2, 3, 4, 5]:
    print(i)

for item in items:
    print(item)
```

**JavaScript 等价**：
```javascript
for (const i of [1, 2, 3, 4, 5]) {
    console.log(i);
}

for (const item of items) {
    console.log(item);
}
```

**映射规则**：
1. `for var in iter:` → `for (const var of iter) {`
2. **Breaking Change**：使用 `of` 而非 `in`
3. 原因：Python 的 `for...in` 是迭代，JS 的 `for...in` 是遍历属性

---

### 5.2 while 循环

`while condition:` → `while (condition) {`

**Pys 语法**：
```python
count = 0
while count < 5:
    print(count)
    count = count + 1
```

**JavaScript 等价**：
```javascript
count = 0;
while (count < 5) {
    console.log(count);
    count = count + 1;
}
```

**映射规则**：
1. `while condition:` → `while (condition) {`
2. 条件表达式需要用括号包裹
3. 循环体末尾自动添加 `}`

---

### 5.3 break 语句

`break` → `break`

**Pys 语法**：
```python
for i in range(10):
    if i == 5:
        break
```

**JavaScript 等价**：
```javascript
for (const i of range(10)) {
    if (i == 5) {
        break;
    }
}
```

**映射规则**：
1. `break` 关键字保持不变
2. 末尾自动添加 `;`

---

### 5.4 continue 语句

`continue` → `continue`

**Pys 语法**：
```python
for i in range(10):
    if i % 2 == 0:
        continue
    print(i)
```

**JavaScript 等价**：
```javascript
for (const i of range(10)) {
    if (i % 2 == 0) {
        continue;
    }
    console.log(i);
}
```

**映射规则**：
1. `continue` 关键字保持不变
2. 末尾自动添加 `;`

---

### 5.5 pass 语句

`pass` → `// pass`

**Pys 语法**：
```python
def empty_function():
    pass

if condition:
    pass
else:
    print("Not empty")
```

**JavaScript 等价**：
```javascript
function empty_function() {
    // pass
}

if (condition) {
    // pass
} else {
    console.log("Not empty");
}
```

**映射规则**：
1. `pass` → 注释 `// pass`
2. 占位语句，不生成实际代码

---

## 6. 逻辑运算符映射

### 6.1 and 运算符

`and` → `&&`

**Pys 语法**：
```python
if x > 0 and x < 10:
    print("Valid")
```

**JavaScript 等价**：
```javascript
if (x > 0 && x < 10) {
    console.log("Valid");
}
```

**映射规则**：
1. `and` → `&&`
2. **Breaking Change**

---

### 6.2 or 运算符

`or` → `||`

**Pys 语法**：
```python
if is_admin or is_superuser:
    print("Access granted")
```

**JavaScript 等价**：
```javascript
if (is_admin || is_superuser) {
    console.log("Access granted");
}
```

**映射规则**：
1. `or` → `||`
2. **Breaking Change**

---

### 6.3 not 运算符

`not` → `!`

**Pys 语法**：
```python
if not is_guest:
    print("Welcome")
```

**JavaScript 等价**：
```javascript
if (!is_guest) {
    console.log("Welcome");
}
```

**映射规则**：
1. `not` → `!`
2. **Breaking Change**

---

## 7. 比较运算符映射

### 7.1 相等运算符

`==` → `===`

**Pys 语法**：
```python
if x == 10:
    print("Equal")
```

**JavaScript 等价**：
```javascript
if (x === 10) {
    console.log("Equal");
}
```

**映射规则**：
1. `==` → `===`
2. **Breaking Change**：自动转为严格相等

---

### 7.2 不等运算符

`!=` → `!==`

**Pys 语法**：
```python
if x != 10:
    print("Not equal")
```

**JavaScript 等价**：
```javascript
if (x !== 10) {
    console.log("Not equal");
}
```

**映射规则**：
1. `!=` → `!==`
2. **Breaking Change**：自动转为严格不等

---

### 7.3 小于运算符

`<` → `<`

**Pys 语法**：
```python
if x < 10:
    print("Less")
```

**JavaScript 等价**：
```javascript
if (x < 10) {
    console.log("Less");
}
```

**映射规则**：
1. `<` 保持不变

---

### 7.4 大于运算符

`>` → `>`

**Pys 语法**：
```python
if x > 10:
    print("Greater")
```

**JavaScript 等价**：
```javascript
if (x > 10) {
    console.log("Greater");
}
```

**映射规则**：
1. `>` 保持不变

---

### 7.5 小于等于运算符

`<=` → `<=`

**Pys 语法**：
```python
if x <= 10:
    print("Less or equal")
```

**JavaScript 等价**：
```javascript
if (x <= 10) {
    console.log("Less or equal");
}
```

**映射规则**：
1. `<=` 保持不变

---

### 7.6 大于等于运算符

`>=` → `>=`

**Pys 语法**：
```python
if x >= 10:
    print("Greater or equal")
```

**JavaScript 等价**：
```javascript
if (x >= 10) {
    console.log("Greater or equal");
}
```

**映射规则**：
1. `>=` 保持不变

---

### 7.7 is 运算符

`is` → `===`

**Pys 语法**：
```python
if x is None:
    print("None")
```

**JavaScript 等价**：
```javascript
if (x === null) {
    console.log("None");
}
```

**映射规则**：
1. `is` → `===`
2. `None` → `null`

---

### 7.8 is not 运算符

`is not` → `!==`

**Pys 语法**：
```python
if x is not None:
    print("Not None")
```

**JavaScript 等价**：
```javascript
if (x !== null) {
    console.log("Not None");
}
```

**映射规则**：
1. `is not` → `!==`
2. `None` → `null`

---

## 8. 打印语句映射（Breaking Change）

### 8.1 print 函数

`print(...)` → `console.log(...)`

**Pys 语法**：
```python
print("Hello")
print("Name:", name)
print(1, 2, 3)
```

**JavaScript 等价**：
```javascript
console.log("Hello");
console.log("Name:", name);
console.log(1, 2, 3);
```

**映射规则**：
1. `print(...)` → `console.log(...)`
2. 参数列表保持不变
3. **Breaking Change**：`print` 不是 Python 的内置函数，而是 Pys 的关键字

**设计原因**：
- `print` 比 `console.log` 更简洁直观
- 与 Python 习惯一致
- 参数传递方式相同

---

## 9. 数据类型映射

### 9.1 布尔值

`True` → `true`  
`False` → `false`

**Pys 语法**：
```python
is_valid = True
is_error = False
```

**JavaScript 等价**：
```javascript
is_valid = true;
is_error = false;
```

**映射规则**：
1. `True` → `true`
2. `False` → `false`
3. 大小写转换

---

### 9.2 空值

`None` → `null`

**Pys 语法**：
```python
value = None
```

**JavaScript 等价**：
```javascript
value = null;
```

**映射规则**：
1. `None` → `null`

---

### 9.3 数组/列表

`[item1, item2, ...]` → `[item1, item2, ...]`

**Pys 语法**：
```python
numbers = [1, 2, 3, 4, 5]
```

**JavaScript 等价**：
```javascript
numbers = [1, 2, 3, 4, 5];
```

**映射规则**：
1. 数组字面量语法保持不变
2. 末尾自动添加 `;`

---

### 9.4 字典/对象

`{key: value}` → `{key: value}`

**Pys 语法**：
```python
person = {"name": "Alice", "age": 30}
```

**JavaScript 等价**：
```javascript
person = {"name": "Alice", "age": 30};
```

**映射规则**：
1. 对象字面量语法保持不变
2. 末尾自动添加 `;`

---

## 10. 算术运算符映射

### 10.1 加法运算符

`+` → `+`

**Pys 语法**：
```python
result = a + b
```

**JavaScript 等价**：
```javascript
result = a + b;
```

**映射规则**：
1. `+` 保持不变

---

### 10.2 减法运算符

`-` → `-`

**Pys 语法**：
```python
result = a - b
```

**JavaScript 等价**：
```javascript
result = a - b;
```

**映射规则**：
1. `-` 保持不变

---

### 10.3 乘法运算符

`*` → `*`

**Pys 语法**：
```python
result = a * b
```

**JavaScript 等价**：
```javascript
result = a * b;
```

**映射规则**：
1. `*` 保持不变

---

### 10.4 除法运算符

`/` → `/`

**Pys 语法**：
```python
result = a / b
```

**JavaScript 等价**：
```javascript
result = a / b;
```

**映射规则**：
1. `/` 保持不变

---

### 10.5 取模运算符

`%` → `%`

**Pys 语法**：
```python
result = a % b
```

**JavaScript 等价**：
```javascript
result = a % b;
```

**映射规则**：
1. `%` 保持不变

---

### 10.6 幂运算符

`**` → `**`

**Pys 语法**：
```python
result = a ** 2
```

**JavaScript 等价**：
```javascript
result = a ** 2;
```

**映射规则**：
1. `**` 保持不变（ES2016+ 支持）

---

## 11. 位运算符映射

### 11.1 按位与运算符

`&` → `&`

**Pys 语法**：
```python
result = a & b
```

**JavaScript 等价**：
```javascript
result = a & b;
```

**映射规则**：
1. `&` 保持不变

---

### 11.2 按位或运算符

`|` → `|`

**Pys 语法**：
```python
result = a | b
```

**JavaScript 等价**：
```javascript
result = a | b;
```

**映射规则**：
1. `|` 保持不变

---

### 11.3 按位异或运算符

`^` → `^`

**Pys 语法**：
```python
result = a ^ b
```

**JavaScript 等价**：
```javascript
result = a ^ b;
```

**映射规则**：
1. `^` 保持不变

---

### 11.4 按位取反运算符

`~` → `~`

**Pys 语法**：
```python
result = ~a
```

**JavaScript 等价**：
```javascript
result = ~a;
```

**映射规则**：
1. `~` 保持不变

---

### 11.5 左移运算符

`<<` → `<<`

**Pys 语法**：
```python
result = a << 2
```

**JavaScript 等价**：
```javascript
result = a << 2;
```

**映射规则**：
1. `<<` 保持不变

---

### 11.6 右移运算符

`>>` → `>>`

**Pys 语法**：
```python
result = a >> 2
```

**JavaScript 等价**：
```javascript
result = a >> 2;
```

**映射规则**：
1. `>>` 保持不变

---

## 12. 赋值运算符映射

### 12.1 加法赋值运算符

`+=` → `+=`

**Pys 语法**：
```python
x += 1
```

**JavaScript 等价**：
```javascript
x += 1;
```

**映射规则**：
1. `+=` 保持不变

---

### 12.2 减法赋值运算符

`-=` → `-=`

**Pys 语法**：
```python
x -= 1
```

**JavaScript 等价**：
```javascript
x -= 1;
```

**映射规则**：
1. `-=` 保持不变

---

### 12.3 乘法赋值运算符

`*=` → `*=`

**Pys 语法**：
```python
x *= 2
```

**JavaScript 等价**：
```javascript
x *= 2;
```

**映射规则**：
1. `*=` 保持不变

---

### 12.4 除法赋值运算符

`/=` → `/=`

**Pys 语法**：
```python
x /= 2
```

**JavaScript 等价**：
```javascript
x /= 2;
```

**映射规则**：
1. `/=` 保持不变

---

### 12.5 取模赋值运算符

`%=` → `%=`

**Pys 语法**：
```python
x %= 2
```

**JavaScript 等价**：
```javascript
x %= 2;
```

**映射规则**：
1. `%=` 保持不变

---

### 12.6 幂赋值运算符

`**=` → `**=`

**Pys 语法**：
```python
x **= 2
```

**JavaScript 等价**：
```javascript
x **= 2;
```

**映射规则**：
1. `**=` 保持不变（ES2016+ 支持）

---

## 13. 注释映射

### 13.1 单行注释

`# comment` → `// comment`

**Pys 语法**：
```python
# 这是注释
x = 10  # 行末注释
```

**JavaScript 等价**：
```javascript
// 这是注释
x = 10;  // 行末注释
```

**映射规则**：
1. `#` → `//`

---

### 13.2 多行注释

`'''comment'''` 或 `"""comment"""` → `/* comment */`

**Pys 语法**：
```python
'''
这是多行注释
第二行
第三行
'''
```

**JavaScript 等价**：
```javascript
/*
这是多行注释
第二行
第三行
*/
```

**映射规则**：
1. `'''...'` 或 `"""..."""` → `/*...*/`

---

## 14. 缩进映射

### 14.1 缩进规则

**Pys 使用缩进定义代码块**：
```python
def outer():
    def inner():
        print("Nested")
    inner()
```

**JavaScript 使用大括号**：
```javascript
function outer() {
    function inner() {
        console.log("Nested");
    }
    inner();
}
```

**映射规则**：
1. 每增加一级缩进 → 添加 `{`
2. 每减少一级缩进 → 添加 `}`
3. 缩进深度必须一致
4. 推荐使用 4 个空格

---

## 15. Breaking Changes 总结

### 15.1 Breaking Changes 列表

| 变更项 | Pys | JavaScript | 原因 |
|--------|-----|------------|------|
| 打印函数 | `print()` | `console.log()` | 更简洁直观 |
| 逻辑运算符 | `and/or/not` | `&&/\|\|/!` | 更符合英语习惯 |
| 相等判断 | `==` | `===` | 避免类型转换问题 |
| 循环语法 | `for x in iter` | `for (x of iter)` | 统一迭代语义 |
| 布尔值 | `True/False` | `true/false` | Python 风格 |
| 空值 | `None` | `null` | Python 风格 |

### 15.2 兼容性影响

**兼容 JavaScript 生态**：
- ✅ 可以使用所有 npm 包
- ✅ 可以调用任何 JavaScript 函数
- ✅ 可以嵌入到现有 JavaScript 项目

**需要注意的地方**：
- ⚠️ `print()` 不是 Python 的内置函数
- ⚠️ `==` 总是严格相等
- ⚠️ `for...in` 使用 `of` 语义

---

## 16. 完整映射示例

### 16.1 示例 1：基础程序

**Pys 源码**：
```python
# 计算器
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

x = 10
y = 5

result1 = add(x, y)
result2 = subtract(x, y)

print("Add:", result1)
print("Subtract:", result2)
```

**JavaScript 输出**：
```javascript
// 计算器
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
x = 10;
y = 5;
result1 = add(x, y);
result2 = subtract(x, y);
console.log("Add:", result1);
console.log("Subtract:", result2);
```

---

### 16.2 示例 2：条件判断

**Pys 源码**：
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

**JavaScript 输出**：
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

---

### 16.3 示例 3：循环

**Pys 源码**：
```python
# 遍历数组
numbers = [1, 2, 3, 4, 5]

for num in numbers:
    if num > 3:
        print(num, "is greater than 3")
    else:
        print(num, "is less than or equal to 3")

# while 循环
count = 0
while count < 5:
    print("Count:", count)
    count = count + 1
```

**JavaScript 输出**：
```javascript
// 遍历数组
numbers = [1, 2, 3, 4, 5];
for (const num of numbers) {
    if (num > 3) {
        console.log(num, "is greater than 3");
    } else {
        console.log(num, "is less than or equal to 3");
    }
}

// while 循环
count = 0;
while (count < 5) {
    console.log("Count:", count);
    count = count + 1;
}
```

---

### 16.4 示例 4：逻辑运算

**Pys 源码**：
```python
x = 10
y = 20
is_valid = True

if x > 0 and y > 0:
    print("Both positive")

if x > 15 or y > 15:
    print("At least one > 15")

if not is_valid:
    print("Invalid")
else:
    print("Valid")
```

**JavaScript 输出**：
```javascript
x = 10;
y = 20;
is_valid = true;
if (x > 0 && y > 0) {
    console.log("Both positive");
}
if (x > 15 || y > 15) {
    console.log("At least one > 15");
}
if (!is_valid) {
    console.log("Invalid");
} else {
    console.log("Valid");
}
```

---

## 17. 未来映射规划

### 17.1 待实现的映射

| 功能 | Pys 语法 | JavaScript 等价 | 状态 |
|------|----------|----------------|------|
| 类定义 | `class Name:` | `class Name {` | 待实现 |
| 继承 | `class Child(Parent):` | `class Child extends Parent {` | 待实现 |
| 模块导入 | `import module` | `import module from 'module'` | 待实现 |
| 异步函数 | `async def func():` | `async function func() {` | 待实现 |
| 列表推导 | `[x for x in list]` | `list.map(x => x)` | 待实现 |

---

**文档版本**：v1.0  
**最后更新**：2026-05-31  
**维护者**：开发者  
