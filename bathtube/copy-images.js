import fs from 'fs'
import path from 'path'

const srcDir = 'C:\\Users\\prasa\\..\\..\\..\\.gemini\\antigravity\\brain\\00d618ee-349d-4125-9f8e-76ca35aefbd7'
// Use double backslashes or direct paths
const absoluteSrcDir = 'C:\\Users\\prasa\\.gemini\\antigravity\\brain\\00d618ee-349d-4125-9f8e-76ca35aefbd7'
const destDir = 'd:\\bathtube\\public\\images'

const images = [
  { src: 'noir_copper_soaking_tub_1782626177744.png', dest: 'noir_copper_soaking_tub.png' },
  { src: 'obsidian_slipper_bath_1782626194919.png', dest: 'obsidian_slipper_bath.png' },
  { src: 'lumiere_nickel_bateau_1782626210401.png', dest: 'lumiere_nickel_bateau.png' },
  { src: 'atelier_brass_vessel_1782626223143.png', dest: 'atelier_brass_vessel.png' },
  { src: 'nero_marquina_pedestal_1782626237992.png', dest: 'nero_marquina_pedestal.png' },
  { src: 'fluted_ivory_porcelain_1782626255116.png', dest: 'fluted_ivory_porcelain.png' }
]

try {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true })
    console.log('Created directory: ' + destDir)
  }

  images.forEach(img => {
    const srcPath = path.join(absoluteSrcDir, img.src)
    const destPath = path.join(destDir, img.dest)
    
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath)
      console.log(`Successfully copied ${img.src} -> ${img.dest}`)
    } else {
      console.warn(`Source image not found: ${srcPath}`)
    }
  })
} catch (err) {
  console.error('Copy script execution failed:', err)
}
