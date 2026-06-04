# 测试类型注解和关键字作为变量名
def greet(name: str) -> str:
    # 使用 function 作为变量名（应该变成 def）
    function = "test"
    return "Hello, " + name + " " + function

def add_with_keywords(var: int, let: float) -> float:
    return var + let

def create_object(class_name: str) -> Dict[str, str]:
    return {"name": class_name}

# 测试各种关键字作为变量名
function = "func"
var = 100
let = "yes"
const = 3.14


print(greet("World"))
print(add_with_keywords(5, 3.5))
