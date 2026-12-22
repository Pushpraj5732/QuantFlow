'use strict'

const header = 'symbol,sector,previous,price,volume,typical'
const demo = header + "\n" + [
  'LYRA,Pharma,100,103.2,2600,1000',
  'ASTER,Pharma,200,203,1800,1000',
  'FERN,Pharma,300,299.1,700,1000',
  'NOVA,Technology,100,102.1,2200,1000',
  'BEAM,Technology,200,199,1200,1000',
  'ORBIT,Technology,100,100.2,930,1000',
  'MINT,Banks,250,251,1100,1000',
  'RIVER,Banks,100,98.7,1700,1000',
  'PEAK,Banks,200,198,1300,1000',
  'EMBER,Energy,100,99.2,1200,1000',
  'LUMEN,Energy,200,196,2500,1000',
  'FLUX,Energy,100,99.5,650,1000'
].join('\n')

function parseSnapshot(text) {
  const [first, ...lines] = text.trim().split(/\r?\n/)
  if (first !== header || !lines.length) throw Error('Expected ' + header + ' and at least one row.')
  const seen = new Set()
  return lines.map((line, i) => {
    const cells = line.split(',').map(value => value.trim())
    const [ticker, sector, ...fields] = cells
    const symbol = ticker.toUpperCase()
    const [previous, price, volume, typical] = fields.map(Number)
    const change = (price / previous - 1) * 100
    const rvol = volume / typical
    if (cells.length !== 6 || cells.includes('') || line.includes('"') ||
        !fields.every(value => /^\d+(\.\d+)?$/.test(value) && Number.isFinite(Number(value))) ||
        previous <= 0 || price <= 0 || typical <= 0 || !Number.isFinite(change + rvol)) {
      throw Error('Check the six fields on line ' + (i + 2) + '.')
    }
    if (seen.has(symbol)) throw Error('Duplicate symbol on line ' + (i + 2) + '.')
    seen.add(symbol)
    return { symbol, sector, price, change, rvol }
  })
}

function rankSectors(stocks) {
  const groups = new Map()
  for (const { sector, change } of stocks) {
    const group = groups.get(sector) || { sector, count: 0, up: 0, change: 0 }
    group.count++
    if (change > 0) group.up++
    group.change += (change - group.change) / group.count
    groups.set(sector, group)
  }
  return [...groups.values()].sort((a, b) => b.change - a.change || a.sector.localeCompare(b.sector))
}

function filterStocks(stocks, sector, minimum) {
  if (!Number.isFinite(minimum) || minimum < 0) throw RangeError('Enter a nonnegative RVOL.')
  return stocks.filter(stock => (!sector || stock.sector === sector) && stock.rvol >= minimum)
}

if (typeof module !== 'undefined') module.exports = { parseSnapshot, rankSectors, filterStocks, demo, header }
