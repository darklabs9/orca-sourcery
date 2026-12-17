export function parseUsage(text: string) {
  const s = text.replaceAll(',', '').replace(/\s+/g, ' ')
  const period = /(\d+) lines? reviewed this billing period/i.exec(s)
  const counts = /Included\s*(\d+) of (\d+)/i.exec(s)
  const seats = /(\d+) seats?\s*[×x]\s*(\d+) lines?/i.exec(s)
  const reset = /Resets\s*(\d{1,2} [A-Za-z]+ \d{4}|[A-Za-z]+ \d{1,2} \d{4})/i.exec(s)
  const total = Number(counts?.[2]),
    used = Number(counts?.[1])
  if (
    !period ||
    !counts ||
    !seats ||
    !reset ||
    !Number.isFinite(Date.parse(reset[1]!)) ||
    !total ||
    used > total ||
    Number(seats[1]) * Number(seats[2]) !== total
  )
    throw Error('Copy the entire Review line usage card including seat count and reset date.')
  return {
    reviewed: Number(period[1]),
    used,
    total,
    seats: Number(seats[1]),
    perSeat: Number(seats[2]),
    reset: reset[1]!,
    asOf: new Date().toLocaleString()
  }
}
