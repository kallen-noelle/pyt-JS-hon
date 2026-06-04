class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def greet(self):
        return "Hello, " + self.name

p = Person("Alice", 25)
print(p.greet())
