import { MiningSimulator } from '@/components/simulator/mining-simulator'
import { promises as fs } from 'fs'
import path from 'path'

export default async function Page() {
  // Read markdown content server-side for both languages
  const filePathFr = path.join(process.cwd(), 'content', 'modele-financier-ferme-mining.md')
  const filePathEn = path.join(process.cwd(), 'content', 'financial-model-bitcoin-mining-farm-en.md')
  
  const [documentationContentFr, documentationContentEn] = await Promise.all([
    fs.readFile(filePathFr, 'utf-8'),
    fs.readFile(filePathEn, 'utf-8'),
  ])

  return (
    <MiningSimulator
      documentationContentFr={documentationContentFr}
      documentationContentEn={documentationContentEn}
    />
  )
}
