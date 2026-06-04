# 测试类型注解
def greet(name: str) -> str:
    return "Hello, " + name

def add(a: int, b: int) -> int:
    return a + b

def process_list(items: List[int]) -> List[int]:
    result = []
    for item in items:
        result.append(item * 2)
    return result

def create_dict() -> Dict[str, int]:
    return {"a": 1, "b": 2}

def mixed_params(x: int, y: float, z: str) -> bool:
    return x > 0 and y < 10 and z != ""

# 测试没有类型注解的函数
def simple_func(a, b):
    return a + b

# 测试之前的功能（多变量赋值）
x, y, z = 1, "test", True

print(greet("World"))
print(add(5, 3))
