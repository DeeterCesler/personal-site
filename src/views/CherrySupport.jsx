'use client';

import React from 'react'

const CherrySupport = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px 40px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6' }}>
    <div style={{ backgroundColor: '#fff', color: '#333', padding: '32px 40px', borderRadius: '12px', boxShadow: '0 2px 16px rgba(0, 0, 0, 0.12)' }}>
      <h1>Cherry Support</h1>

      <p>Need help, found a bug, or have an idea? Email <a href="mailto:me+cherry@deetercesler.com">me+cherry@deetercesler.com</a>. Please include your iPhone model and, if you can, a screenshot.</p>

      <h2>How do I scan my prints?</h2>

      <p>Lay one or more instant photos on a plain surface, point your camera at them, and tap the red button. Cherry finds each print, straightens it, and crops it. To use photos you already took, tap Import instead.</p>

      <h2>Cherry missed a print or cropped it wrong</h2>

      <p>Open the drawer at the bottom of the camera screen. Tap a photo to move its corners, or tap Add a missed card to place the corners of a print yourself.</p>

      <h2>Where are my saved photos?</h2>

      <p>Every photo you save goes to two places: the Library inside Cherry (tap Library on the camera screen) and your iPhone Photos app. If they are not showing up in Photos, open Settings, then Cherry, then Photos, and allow Cherry to add photos.</p>

      <h2>Will I lose my photos if I delete the app?</h2>

      <p>Deleting Cherry deletes its own Library. The copies in your iPhone Photos stay where they are.</p>

      <h2>How do I change the app icon?</h2>

      <p>Press and hold the Cherry icon on your Home Screen, then tap Change icon.</p>

      <h2>Privacy</h2>

      <p>Cherry does not upload your photos. Read the full <a href="/cherry/privacy">privacy policy</a>.</p>
    </div>
    </div>
  )
}

export default CherrySupport
