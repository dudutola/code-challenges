const {Kata} = require('./volume-of-a-cuboid');

it('should return the volume of a cuboid', () => {
  expect(Kata.getVolumeOfCuboid(1,2,2)).toStrictEqual(4);
  expect(Kata.getVolumeOfCuboid(6,2,5)).toStrictEqual(60);
})
