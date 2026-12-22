'use strict'

const get = id => document.getElementById(id)
const direction = value => value > 0 ? 'up' : value < 0 ? 'down' : ''
const pct = value => (value > 0 ? '+' : '') + value.toFixed(2) + '%'
let stocks = []
let activeSector
const minimum = get('minimum')

function show(sector) {
  activeSector = sector
  const valid = minimum.validity.valid
  const filtered = valid ? filterStocks(stocks, sector, minimum.valueAsNumber) : []
  get('feedback').textContent = !valid ? 'Enter a minimum RVOL of zero or more.'
    : filtered.length ? '' : 'No matches. Lower the minimum RVOL or choose Show all.'
  get('title').textContent = (sector || 'All stocks') + ' · ' + filtered.length
  for (const card of get('cards').children) {
    card.setAttribute('aria-pressed', String(card.dataset.sector === sector))
  }
  const body = get('rows')
  body.replaceChildren()
  for (const item of filtered.sort((a, b) => b.change - a.change)) {
    const row = body.insertRow()
    row.insertCell().textContent = item.symbol
    row.insertCell().textContent = item.sector
    row.insertCell().textContent = item.price.toFixed(2)
    const change = row.insertCell()
    change.className = direction(item.change)
    change.textContent = pct(item.change)
    row.insertCell().textContent = item.rvol.toFixed(2) + '×'
  }
}

function loadSnapshot(text, label) {
  stocks = parseSnapshot(text)
  minimum.value = '0'
  get('error').textContent = ''
  get('source').textContent = label + ' · ' + stocks.length + ' stocks'
  get('cards').replaceChildren()
  for (const group of rankSectors(stocks)) {
    const card = document.createElement('button')
    card.dataset.sector = group.sector
    card.textContent = group.sector
    const value = document.createElement('strong')
    value.className = direction(group.change)
    value.textContent = pct(group.change)
    const breadth = document.createElement('small')
    breadth.textContent = group.up + ' of ' + group.count + ' advancing'
    card.append(value, breadth)
    card.onclick = () => show(group.sector)
    get('cards').append(card)
  }
  show()
}

get('file').onchange = async event => {
  const file = event.target.files[0]
  if (!file) return
  event.target.value = ''
  try {
    if (file.size > 1000000) throw Error('Choose a file under 1 MB.')
    loadSnapshot(await file.text(), file.name)
  } catch (error) {
    get('error').textContent = error.message + ' Previous data still shown.'
  }
}
get('import').onclick = () => get('file').click()
minimum.oninput = () => show(activeSector)
get('all').onclick = () => {
  minimum.value = '0'
  show()
}
get('reset').onclick = () => loadSnapshot(demo, 'Demo · fictional data')
get('reset').click()
