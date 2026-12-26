// kleine hulpfuncties voor productgegevens, gedeeld door de kaart en de detailpagina

// index van het eerste woord met een cijfer = de modelcode (bv. "VX-30")
function modelIndex(words) {
  return words.findIndex((word) => /\d/.test(word))
}

// korte naam zoals in Figma: alles tot en met de modelcode
// bv. "Groove VX-30 Belt Drive Turntable" wordt "Groove VX-30"
export function getShortName(name) {
  const words = name.split(' ')
  const index = modelIndex(words)
  if (index === -1) return name
  return words.slice(0, index + 1).join(' ')
}

// soort toestel: alles na de modelcode, enkel de eerste letter als hoofdletter
// bv. "Groove VX-30 Belt Drive Turntable" wordt "Belt drive turntable"
export function getProductType(name) {
  const words = name.split(' ')
  const rest = words.slice(modelIndex(words) + 1).join(' ').toLowerCase()
  if (!rest) return ''
  return rest.charAt(0).toUpperCase() + rest.slice(1)
}

// sleutel uit technicalData als leesbaar label
// bv. "wowAndFlutter" wordt "Wow and flutter"
export function getSpecLabel(key) {
  const words = key.replace(/([A-Z])/g, ' $1').toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

// prijs als tekst: hele bedragen zonder decimalen (€379), anders met 2 (€9.90)
// withDecimals: true geeft altijd 2 decimalen, zoals in de lijst van de bundel (€12.00)
export function formatPrice(value, withDecimals = false) {
  const decimals = withDecimals || !Number.isInteger(value) ? 2 : 0
  return `€${value.toFixed(decimals)}`
}
