const test = require('node:test')
const assert = require('node:assert/strict')
const { parseSnapshot, rankSectors, demo, header } = require('./scanner')
const read = rows => parseSnapshot(header + '\r\n' + rows)

test('demo ranks four sectors and reports breadth', () => {
  const sectors = rankSectors(parseSnapshot(demo))
  assert.equal(sectors.length, 4)
  assert.equal(sectors[0].sector, 'Pharma')
  assert.equal(sectors[0].up, 2)
})

test('equal weighting includes flat stocks and zero volume', () => {
  const stocks = read('A,X,10,15,0,100\nB,X,100,100,200,100')
  assert.equal(stocks[0].rvol, 0)
  assert.equal(stocks[1].rvol, 2)
  assert.deepEqual(rankSectors(stocks), [{ sector: 'X', count: 2, up: 1, change: 25 }])
})

test('invalid inputs cannot produce a partial ranking', () => {
  for (const row of ['', 'A,X,0,4,2,5', 'A,X,1,1,1,0', 'A,X,2,1,,4', 'A,X,2,1,-1,4',
    'A,X,2,1,5,4\na,Y,3,2,7,4', 'A,X,1,foo,3,4']) {
    assert.throws(() => read(row))
  }
  assert.throws(() => parseSnapshot('bad header\nA,X,1,2,3,4'))
})
