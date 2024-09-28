const {order} = require('./your-order-please')

it('should return the sorted words as a single string', () => {
  expect(order("is2 Thi1s T4est 3a")).toStrictEqual("Thi1s is2 3a T4est")
  expect(order("")).toStrictEqual("")
  expect(order("4of Fo1r pe6ople g3ood th5e the2")).toStrictEqual("Fo1r the2 g3ood 4of th5e pe6ople")
})
