/**
 * Land as a dot grid for the home page's horizon, one bit per dot: rows from 84°N to 4°N, 0.9° apart, with the
 * number of dots per row shrinking towards the pole so they stay evenly spaced. CANADA holds one bit for
 * each land dot in Canada's bounding box. Made from Natural Earth coastlines (public domain).
 */
const STEP = 0.9
const TOP = 84
const BOTTOM = 4
const LAND = 'AAAAAAAAAY4AAAAAAPeAAAAAAAHv8AAAAAAABf/gIQCAAAAAff+BAAGAAAAAD3/wGAABAAAAAIM//AMAAAAAAAAILn/4AAAQDAAAAABFAP/gAADAPgIAAAAM/A/+AAAGA/wHAAAAMBAB/8AAAEA/wAAAAABg6wH/gAAAIB/+QAAAAAbyfAf/AAAAIf//8cAD////l+A/+AAAAYf//+/gAA8AA838D/wAAHAAb////+AAP+ffqZwX/gAA+AC//////Tv/////////////w/5IAAAAAAB//////////////hoAQAAAAAAAP/////////////+DgAgAAAAAABD//////////////84AAAAAAAAAA3///////////////zgAAAAAAAAAAAH/////3DwPgDgAPv3//////////+BH/////5A8D4AAAD9////////////+AP/////4WkAeAAAB/f///////////36A//////4B4APAAAAfz///////////9/AA/r////4A8ABgAAAH8////////////j4AA+g////wB8gAAAAAD+B///////////8YAAD4A////wD9gAAAAABuH//////////+AGAAADAA////gD/gAAAACAOD///////////gDgAAAUAD////gH/AAAAAHAuP///////////gA8AAAIAAP///+A/8AAAAAMDYf///////////gA8AAAIAAD////+P/gAAAAAwKD///////////+AB8AAAAAAB/////P/+AAAAA2Bz////////////8ADgAAAAAAE/////n//AAAAAbh//////////////9AOAAAAAAAB/////n//AAAAAN5///////////////4AgAAAAAAAD////////AAAAAB5///////////////6AIAAAAAAAA////////oAAAAAHP///////////////6AAAAAAAAAAF//////8jAAAAAAD////////////////6AAAAAAAAAABf/////9g4AAAAAB/////////////////oAAAAAAAAAABf/////9w+AAAAAB/////////////////8AAAAAAAAAAAD///////gEAAAAAA/////v///////////+QAAAAAAAAAAAf//////+wAAAAAAB////I/x//////////+AAAAAAAAAAAAH///////8AAAAAAAH/v/5/8P//////////wgAAAAAAAAAAAP//////+wAAAAAAAD/5/8B/H//////////+GAAAAAAAAAAAAf//////wAAAAAAADn+c/8Afj///////////BwAAAAAAAAAAAH//////+AAAAAAAAP+C4/wAfD//////////wHAAAAAAAAAAAAD///////gAAAAAAAD/wDj+OD8P/////////+AIAAAAAAAAAAAAD//////+AAAAAAAAB/gY57f//D//////////gDAAAAAAAAAAAAAP//////wAAAAAAAAD+AQRj///H/////////bABgAAAAAAAAAAAAD//////wAAAAAAAAA/wACMP//4f////////wGAGAAAAAAAAAAAAAD//////0AAAAAAAAAP4ALDn//8P////////+BwBgAAAAAAAAAAAAAP//////gAAAAAAAAAfgDECH//+P/////////4YBgAAAAAAAAAAAAAD//////4AAAAAAAAABh/4AATf///////////+DgeAAAAAAAAAAAAAAH//////wAAAAAAAAAB3/4AMBP///////////+Ax/AAAAAAAAAAAAAAAf/////8AAAAAAAAAAH//gAAA////////////+BHYAAAAAAAAAAAAAAAH/////4AAAAAAAAAAH//4AAAf////////////wBYAAAAAAAAAAAAAAAAP/////gAAAAAAAAAAf//+BgA/////////////4BgAAAAAAAAAAAAAAAAD/////gAAAAAAAAAAH///4fAH/////////////gEAAAAAAAAAAAAAAAAAE/////AAAAAAAAAAAP///8f///////////////wAAAAAAAAAAAAAAAAAABP///DwAAAAAAAAAAB/////////v//////////+AAAAAAAAAAAAAAAAAAADf/+ABgAAAAAAAAAAD/////////n///////////gAAAAAAAAAAAAAAAAAAAL//gAOAAAAAAAAAAA/////////+P//////////+AAAAAAAAAAAAAAAAAAAA5//AAMAAAAAAAAAAD///////5//D//////////8AAAAAAAAAAAAAAAAAAAACf/gADAAAAAAAAAAA////////P/8B//////////gAAAAAAAAAAAAAAAAAAAAE//AACAAAAAAAAAAB////////H/+Ef/////////gAAAAAAAAAAAAAAAAAAAABH/gAAEAAAAAAAAAAf///////8//xgA////////8gAAAAAAAAAAAAAAAAAAAABP/AAAAAAAAAAAAAB////////4///wA////////xgAAAAAAAAAAAAAAAAAAAAAD/AAHgAAAAAAAAAA////////+P//+AD///v///4IAAAAAAAAAAAAAAAAAAAAAAP8ABDgAAAAAAAAAH////////+f//8AP//9f//+AAAAAAAAAAAAAAAAAAAAAAAAf8B4BwAAAAAAAAAH////////+f//4AG//4P//IAAAAAAAAAAAAAAACAAAAAAAAH/A8AOAAAAAAAAAA/////////x//+AAH/+A//wgAAAAAAAAAAAAAAAIAAAAAAAAP+BwAA4AAAAAAAAB/////////h//+AAP/4A//jAAAAAAAAAAAAAAAAAAAAAAAAAD/vwAz6wAAAAAAAA/////////4f/+AAD/8AP/4gAwAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAH/////////h//gAAP/AA//gADAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAf/////////h/4AAAf8AA3/wAHAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAP/////////x/4AAAP4AAD/8ADAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAH/////////+P4AAAB/AAAf/gAQAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAf/////////88AAAAH4AAB/+AB4AAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAA//////////9gAAAAH4AABf8ABIAAAAAAAAAAAAAAAAAAAAAAAAAAPAAoAAAAAAAAAf//////////AAAAAD4AABj+AACAAAAAAAAAAAAAAAAAAAAAAAAAABgB3AAAAAAAAAD//////////w8AAAAfAAAIfgACgAAAAAAAAAAAAAAAAAAAAAAAAAAOAe/eAAAAAAAAP///////////wAAAB4AAAgYACMAAAAAAAAAAAAAAAAAAAAAAAAAAAMZ//8AAAAAAAAP///////////AAAADoAACBgAISAAAAAAAAAAAAAAAAAAAAAAAAAAAPP//8AAAAAAAAf//////////+AAAABMAADAAAAWAAAAAAAAAAAAAAAAAAAAAAAAAAABP///AAAAAAAAH//////////+AAAAAOAAAgAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAAB///////////AAAAADAAAMAAIDAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAP/g////////gAAAAAAAADgAHAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAwQD///////4AAAAAAAAccAD4AAAAAAAAAAAA'
const CANADA = '/88fHhw+HP87/f/gL7+//v//7/0Ds4D/9/+XA////w8D///8DoP///6PgP//////////////+/////////+/////n////+/////7/////7/////9//////////////////////////////////////////////////////wAAD///8AAAAf//8AAAAD/5wAAAAH/nwAAAAD/j4AAAAAfAwAAAAAwAAAAAAcAAAAAAAAA'

const RAD = Math.PI / 180
const bitsOf = (b64) => {
  const s = atob(b64)
  return (i) => (s.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1
}

/** Unit vectors of every land dot: { xyz: Float32Array, canada: Uint8Array } */
export default function landDots() {
  const land = bitsOf(LAND)
  const canada = bitsOf(CANADA)
  const xyz = []
  const isCanada = []
  let k = 0
  let c = 0
  for (let r = 0, lat = TOP; lat >= BOTTOM; r++, lat = TOP - r * STEP) {
    const cos = Math.cos(lat * RAD)
    const sin = Math.sin(lat * RAD)
    const n = Math.max(1, Math.round((360 * cos) / STEP))
    for (let i = 0; i < n; i++, k++) {
      if (!land(k)) continue
      const lon = -180 + (360 * (i + 0.5)) / n
      xyz.push(cos * Math.sin(lon * RAD), sin, cos * Math.cos(lon * RAD))
      isCanada.push(lat > 41 && lon > -141.5 && lon < -52 ? canada(c++) : 0)
    }
  }
  return { xyz: new Float32Array(xyz), canada: new Uint8Array(isCanada) }
}
