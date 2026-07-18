n=int(input())
a=list(map(int,input().split()))
largest=float('-inf')
second=float('-inf')
for j in a:
    if j>largest:
        second=largest
        largest=j
    elif j>second and j!=largest:
        second=j
print(largest,second)
print(sum(a))
