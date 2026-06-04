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
