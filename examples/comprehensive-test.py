# ========================================
# Pys 综合测试文件 - 验证所有语法映射
# ========================================

print("===== 测试基础语句映射 =====")

# 2.1 变量定义和赋值
x = 10
name = "Alice"
is_valid = True
is_empty = False
value = None

print(x)
print(name)
print(is_valid)
print(is_empty)
print(value)

print("\n===== 测试算术运算符 =====")

# 10. 算术运算符
a = 10
b = 3
print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a % b)
print(a ** 2)
print(2 ** 3)

print("\n===== 测试比较运算符 =====")

# 7. 比较运算符
print(x == 10)
print(x != 5)
print(x < 15)
print(x > 5)
print(x <= 10)
print(x >= 10)

print("\n===== 测试逻辑运算符 =====")

# 6. 逻辑运算符
is_admin = True
is_superuser = False
is_guest = False

if x > 0 and x < 20:
    print("x is between 0 and 20")

if is_admin or is_superuser:
    print("Has some access")

if not is_guest:
    print("Not a guest")

print("\n===== 测试 is 运算符 =====")

# 7.7 is 运算符
if value is None:
    print("value is None")

if value is not None:
    print("value is not None")

print("\n===== 测试条件语句 =====")

# 4. 条件语句
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"

print(grade)

print("\n===== 测试三元运算符 =====")

# 4.4 三元运算符
result = "yes" if x > 0 else "no"
print(result)

status = "positive" if x > 0 else "negative" if x < 0 else "zero"
print(status)

print("\n===== 测试循环语句 =====")

# 5.1 for 循环
for i in [1, 2, 3, 4, 5]:
    print(i)

# 5.2 while 循环
count = 0
while count < 3:
    print(count)
    count = count + 1

print("\n===== 测试 break 和 continue =====")

for i in range(10):
    if i == 3:
        break
    if i == 1:
        continue
    print(i)

print("\n===== 测试 pass 语句 =====")

def empty_function():
    pass

print("Empty function defined")

if True:
    pass
else:
    print("This won't print")

print("\n===== 测试 Lambda =====")

# 3.3 Lambda 表达式
double = lambda x: x * 2
print(double(5))

add = lambda a, b: a + b
print(add(3, 4))

numbers = [1, 2, 3, 4, 5]
squared = lambda x: x ** 2
print(squared(3))

print("\n===== 测试赋值运算符 =====")

# 12. 赋值运算符
num = 10
num += 5
print(num)

num -= 3
print(num)

num *= 2
print(num)

num /= 4
print(num)

num = 10
num %= 3
print(num)

num = 2
num **= 3
print(num)

print("\n===== 测试数组 =====")

# 9.3 数组
numbers = [1, 2, 3, 4, 5]
print(numbers[0])
print(numbers[2])
print(len(numbers))

print("\n===== 测试注释 =====")

# 这是单行注释
print("Comment test")

'''
这是多行注释
第二行
第三行
'''

print("\n===== 测试函数定义 =====")

# 3.1 函数定义
def greet(name):
    return "Hello, " + name

message = greet("Alice")
print(message)

def add(a, b):
    return a + b

result = add(10, 20)
print(result)

print("\n===== 测试嵌套语句 =====")

# 嵌套的条件和循环
for i in range(5):
    if i > 2:
        print(i)
        for j in range(2):
            print(i, j)

print("\n===== 所有测试完成 =====")
