# PyScript 示例应用

# 基本数据类型
let message = "Hello from PyScript!"
let number = 42
let pi = 3.14159
let is_active = true
let nothing = null

# 多变量赋值
let x, y, z = 1, 2, 3

# 函数定义
function greet(name):
    return "Hello, " + name + "!"

# 异步函数
async def fetch_user_data(user_id):
    # 模拟异步操作
    return {
        "id": user_id,
        "name": "Alice",
        "email": "alice@example.com"
    }

# 类定义
class Person:
    species = "Human"
    
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def introduce(self):
        return "Hi, I'm " + self.name + " and I'm " + str(self.age) + " years old."

# 继承
class Student extends Person:
    def __init__(self, name, age, grade):
        self.name = name
        self.age = age
        self.grade = grade
    
    def study(self):
        return self.name + " is studying hard!"

# Lambda 表达式
let square = (x) => (x * x)
let add = (a, b) => (a + b)

# 控制流
function demo_control_flow():
    # if 语句
    let score = 85
    
    if (score >= 90):
        print("Excellent!")
    elif (score >= 80):
        print("Good job!")
    else:
        print("Keep trying!")
    
    # for 循环
    print("\nCounting:")
    for (const item of [1, 2, 3, 4, 5]):
        print("Number: " + str(item))
    
    # while 循环
    print("\nWhile loop:")
    let count = 3
    while ((count > 0)):
        print("Countdown: " + str(count))
        count = (count - 1)
    
    # 三元运算符
    let result = (score >= 60) ? "Pass" : "Fail"
    print("\nResult: " + result)

# 异步主函数
async def main():
    print("=== PyScript Demo App ===\n")
    
    # 基本输出
    print(message)
    print("Number: " + str(number))
    print("Pi: " + str(pi))
    print("Active: " + str(is_active))
    
    # 多变量赋值
    print("\nMulti-variable assignment:")
    print("x=" + str(x) + ", y=" + str(y) + ", z=" + str(z))
    
    # 函数调用
    print("\n" + greet("Bob"))
    
    # Lambda 表达式
    print("\nLambda expressions:")
    print("square(5) = " + str(square(5)))
    print("add(3, 7) = " + str(add(3, 7)))
    
    # 类的使用
    print("\n=== Class Demo ===")
    let person = new Person("Charlie", 30)
    print(person.introduce())
    
    let student = new Student("David", 20, "A")
    print(student.introduce())
    print(student.study())
    
    # 控制流
    print("\n=== Control Flow Demo ===")
    demo_control_flow()
    
    # 异步函数
    print("\n=== Async/Await Demo ===")
    let user_data = await fetch_user_data(123)
    print("User: " + user_data["name"])
    print("Email: " + user_data["email"])
    
    print("\n=== Demo Complete ===")

# 运行主程序
main()
