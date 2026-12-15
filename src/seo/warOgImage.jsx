import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Link preview for a /war/<slug> result: the quiz's manila folder with the war's orders.
const fontDir = join(process.cwd(), 'src/seo/fonts')
const fonts = Promise.all([
  ['Black Ops One', 'BlackOpsOne-Regular.ttf', 400],
  ['Courier Prime', 'CourierPrime-Regular.ttf', 400],
  ['Courier Prime', 'CourierPrime-Bold.ttf', 700],
].map(async ([name, file, weight]) => ({ name, data: await readFile(join(fontDir, file)), weight, style: 'normal' })))

export const WAR_OG_SIZE = { width: 1200, height: 630 }

const INK = '#25221a'
const RED = '#a3221a'
const FOLDER = '#c09a55'

export async function renderWarOgImage(war) {
  const nameSize = war.name.length > 40 ? 60 : war.name.length > 24 ? 72 : 96
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '40px 60px 0',
        backgroundColor: '#191b14', backgroundImage: 'radial-gradient(ellipse at 50% 20%, #2a2e20 0%, #15170f 75%)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', height: 52, padding: '0 30px', alignItems: 'center', background: FOLDER,
            borderRadius: '16px 16px 0 0', fontFamily: 'Courier Prime', fontWeight: 700, fontSize: 28, color: '#3a2e14' }}>Orders</div>
          <div style={{ display: 'flex', fontFamily: 'Black Ops One', fontSize: 44, color: '#efe6c9', marginBottom: 12 }}>Pick your war</div>
        </div>
        <div style={{ display: 'flex', flex: 1, background: FOLDER, borderRadius: '0 18px 0 0', padding: '18px 18px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, position: 'relative', background: '#f1e6c6',
            padding: '48px 56px 0', color: INK }}>
            <div style={{ display: 'flex', fontFamily: 'Courier Prime', fontSize: 32, color: '#5c5541' }}>You have been assigned to</div>
            <div style={{ display: 'flex', fontFamily: 'Black Ops One', fontSize: nameSize, lineHeight: 1.04, marginTop: 16, maxWidth: 960 }}>{war.name}</div>
            <div style={{ display: 'flex', fontFamily: 'Courier Prime', fontWeight: 700, fontSize: 40, color: RED, marginTop: 22 }}>{war.years}</div>
            <div style={{ display: 'flex', position: 'absolute', right: 56, bottom: 46, transform: 'rotate(-8deg)', border: `7px solid ${RED}`,
              borderRadius: 10, padding: '10px 24px 4px', fontFamily: 'Black Ops One', fontSize: 60, color: RED, opacity: 0.9 }}>Assigned</div>
          </div>
        </div>
      </div>
    ),
    { ...WAR_OG_SIZE, fonts: await fonts },
  )
}
