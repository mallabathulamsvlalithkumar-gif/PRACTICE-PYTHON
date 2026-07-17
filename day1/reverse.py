def reverse(a):
    rev = ""
    for i in range(len(a)-1, -1, -1):
        rev += a[i]
    return rev

a = "nandu"
print(reverse(a))