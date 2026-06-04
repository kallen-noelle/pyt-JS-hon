# This is a single-line comment

x = 10
y = 20

"""
This is a multiline comment
with multiple lines
"""

print(x + y)


# Another comment after empty lines
class Test:
    # Comment inside class
    value = 42
    
    def method(self):
        # Comment inside method
        return self.value

'''
Another multiline comment
using single quotes
'''

result = Test()
print(result.method())
