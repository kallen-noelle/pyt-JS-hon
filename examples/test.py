# 简化测试用例：异步函数和基本语法

print("===== 测试 1. 基本数据类型 =====")
int_var = 42
float_var = 3.14
str_var = "hello"
bool_true = True
bool_false = False
none_var = None

list_var = [1, 2, 3]
dict_var = {"key": "value", "name": "test"}

print(int_var)
print(float_var)
print(str_var)
print(bool_true)
print(bool_false)
print(none_var)
print(list_var)
print(dict_var)

print("\n===== 测试 2. 多变量赋值 =====")
a, b, c = 10, 20, 30
print(a, b, c)

print("\n===== 测试 3. 函数定义 =====")

def greet(name, message):
    return message + ", " + name

def say_hello(name, greeting="Hello"):
    return greeting + " " + name

print(greet("Alice", "Hi"))
print(say_hello("Bob"))

# Lambda 表达式
square = lambda x: x * x
add = lambda a, b: a + b
print(square(5))
print(add(3, 7))

print("\n===== 测试 4. 异步函数定义 =====")

# 基本异步函数
async def fetch_data(url):
    return {"url": url, "status": "ok"}

# 异步函数带参数
async def async_greet(name, times):
    return "Hello, " + name + "!"

# 异步函数带默认值
async def async_with_default(x=10, y=20):
    return x + y

# 异步函数中的 await
async def use_await():
    data = await fetch_data("http://example.com")
    return data["status"]

# 嵌套异步调用
async def outer_async():
    inner_result = await inner_async()
    return inner_result + " - outer"

async def inner_async():
    return "inner result"

# 异步主函数
async def main():
    print("Main function started")
    
    result1 = await fetch_data("http://api.example.com")
    print("Fetched:", result1)
    
    greeting = await async_greet("World", 2)
    print(greeting)
    
    sum_result = await async_with_default(100, 200)
    print("Sum:", sum_result)
    
    status = await use_await()
    print("Status:", status)
    
    nested = await outer_async()
    print("Nested:", nested)
    
    print("Main function finished")

print("\n===== 测试 5. 控制流 =====")

# if 语句
x = 10
if x > 0:
    print("x is positive")
elif x < 0:
    print("x is negative")
else:
    print("x is zero")

# for 循环
for item in [1, 2, 3]:
    print(item)

# while 循环
count = 0
while count < 3:
    print(count)
    count = count + 1

# 三元运算符
result = "yes" if x > 0 else "no"
print(result)

print("\n===== 测试 6. 类定义 =====")

class Person:
    species = "Human"
    
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def greet(self):
        return "Hello, my name is " + self.name

class Student(Person):
    def __init__(self, name, age, grade):
        self.name = name
        self.age = age
        self.grade = grade
    
    def study(self):
        return "Studying hard!"

person = Person("Alice", 25)
print(person.greet())

student = Student("Bob", 20, "A")
print(student.greet())
print(student.study())

print("\n===== 测试 7. 关键字变量名 =====")
function = "test"
var = 100
let = "yes"
print(function, var, let)

print("\n===== 所有测试完成 =====")
