Start
  |
  v
left=0, right=n-1, pos=n-1, result=[0..0]
  |
  v
While left <= right:
    if (a[left]^2 > a[right]^2):
         result[pos] = a[left]^2
         left++
    else:
         result[pos] = a[right]^2
         right--
    pos--
  |
  v
Return result