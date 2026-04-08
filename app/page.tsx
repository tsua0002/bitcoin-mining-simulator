import { MiningSimulator } from '@/components/simulator/mining-simulator'
import { promises as fs } from 'fs'
import path from 'path'

export default async function Page() {
  // Lire le contenu du fichier markdown côté serveur
  const filePath = path.join(process.cwd(), 'content', 'modele-financier-ferme-mining.md')
  const documentationContent = await fs.readFile(filePath, 'utf-8')

  return <MiningSimulator documentationContent={documentationContent} />
}
