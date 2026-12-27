import type { BlendKind, Plant, TemperamentResult } from '@/types/natural'

export function temperamentFromScores(thermal: number, moisture: number): TemperamentResult {
  const hot = thermal > 0
  const dry = moisture > 0
  const name = `${hot ? 'issiq' : 'sovuq'} va ${dry ? 'quruq' : 'nam'}`
  const humor =
    hot && dry ? 'safro (sariq o‘t)' : hot ? 'qon (dam)' : dry ? 'savdo (qora o‘t)' : 'balg‘am'
  const advice = hot
    ? 'Sizga sovuq sifatli o‘simliklar muvozanat beradi, masalan kashnich urug‘i.'
    : 'Sizga issiq sifatli o‘simliklar muvozanat beradi, masalan zanjabil yoki yalpiz.'

  return { hot, dry, name, humor, advice }
}

export function thermalNet(list: readonly Plant[]): number {
  return list.reduce((sum, plant) => sum + (plant.warm ? plant.thermalDegree : -plant.thermalDegree), 0)
}

export function blendKind(net: number): BlendKind {
  if (net > 0) return 'isituvchi'
  if (net < 0) return 'sovutuvchi'
  return 'muvozanatli'
}

export function blendFitsTemperament(hot: boolean, net: number): boolean {
  return (hot && net <= 0) || (!hot && net >= 0)
}
