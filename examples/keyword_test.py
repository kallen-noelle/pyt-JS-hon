# 测试 JavaScript 关键字作为变量名
function = 42  # 应该变成 def
var = "hello"  # 应该变成 var_
let = 3.14  # 应该变成 let_
const = true  # 应该变成 const_
class = "test"  # 应该变成 class_
if = 100  # 应该变成 if_
else = 200  # 应该变成 else_
for = [1, 2, 3]  # 应该变成 for_
while = "loop"  # 应该变成 while_
return = "value"  # 应该变成 return_
new = "object"  # 应该变成 new_
this = "self"  # 应该变成 this_

# 测试普通变量名
normal_variable = "this is fine"

# 测试函数使用关键字参数
def test_func(var, let):
    return var + let

result = test_func("a", "b")
print(result)

# 测试多变量赋值包含关键字
a, function, c = 1, 2, 3
print(a, function, c)
