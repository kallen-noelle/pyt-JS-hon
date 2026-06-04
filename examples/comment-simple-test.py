# This is a top level comment
class Test:
    def method1(self):
        # Comment inside method
        return "method1"
    
    def method2(self, x):
        return "method2: " + x

# Another comment
t = Test()
print(t.method1())
print(t.method2("test"))
