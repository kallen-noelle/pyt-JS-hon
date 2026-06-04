# Pys 语法映射完整测试

print("===== 测试 2. 基础语句 =====")

# 2.1 变量定义和赋值
name = "Alice"
is_valid = True
is_empty = False
value = None

print(name)
print(is_valid)
print(is_empty)
print(value)

# 测试多变量赋值
a,b = 1,2
print(a, b)

x,y,z = "hello", 3.14, true
print(x, y, z)

# 测试重新赋值已有变量
a,b = 10, 20
print(a, b)

# 测试交换变量值
a,b = b,a
print(a, b)


print("\n===== 测试 10. 算术运算符 =====")

a = 10
b = 3
print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a % b)
print(a ** 2)

print("\n===== 测试 7. 比较运算符 =====")

print(x == 10)
print(x != 5)
print(x < 15)
print(x > 5)
print(x <= 10)
print(x >= 10)

print("\n===== 测试 6. 逻辑运算符 =====")

# 逻辑与、或、非
if x > 0 and x < 20:
    print("x is between 0 and 20")

is_admin = True
is_superuser = False
if is_admin or is_superuser:
    print("Has some access")

is_guest = False
if not is_guest:
    print("Not a guest")

print("\n===== 测试 7.7 is 运算符 =====")

# is 和 is not
if value is None:
    print("value is None")

if x is not None:
    print("x is not None")

print("\n===== 测试 4. 条件语句 =====")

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

print("\n===== 测试 4.4 三元运算符 =====")

result = "yes" if x > 0 else "no"
print(result)

status = "positive" if x > 0 else "negative"
print(status)

print("\n===== 测试 5. 循环语句 =====")

# for 循环
for i in [1, 2, 3, 4, 5]:
    print(i)

# while 循环
count = 0
while count < 3:
    print(count)
    count = count + 1

print("\n===== 测试 5.1 break 和 continue =====")

for n in [1, 2, 3, 4, 5]:
    if n == 3:
        break
    print(n)

print("\n===== 测试 3.3 Lambda =====")

double = lambda x: x * 2
print(double(5))

add = lambda a, b: a + b
print(add(3, 4))

print("\n===== 测试 3.1 函数定义 =====")

def greet(name):
    return "Hello, " + name

message = greet("Alice")
print(message)

def add_numbers(a, b):
    return a + b

sum_result = add_numbers(10, 20)
print(sum_result)

print("\n===== 所有测试完成 =====")


# Test class conversion
class Person:
    species = "Human"
    
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def greet(self):
        a=1
        return "Hello, my name is " + self.name
    
    def get_age(self):
        return self.age

# Test inheritance
class Student(Person):
    def __init__(self, name, age, grade):
        self.name = name
        self.age = age
        self.grade = grade
    
    def study(self):
        return "Studying hard!"

# Test usage
person = Person("Alice", 25)
print(person.greet())
print(person.get_age())

student = Student("Bob", 20, "A")
print(student.greet())
print(student.study())
