'use client';

import React from 'react'

const CherryPrivacy = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px 40px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6' }}>
    <div style={{ backgroundColor: '#fff', color: '#333', padding: '32px 40px', borderRadius: '12px', boxShadow: '0 2px 16px rgba(0, 0, 0, 0.12)' }}>
      <h1>Privacy Policy for Cherry</h1>
      <p><em>Last updated: 17 December 2026</em></p>

      <p>Cherry scans instant film photos, crops them, and saves them in the app and in your iPhone Photos. This policy explains, in plain language, what the app does and does not do with your information.</p>

      <h2>The short version</h2>

      <ul>
        <li>The app has no accounts and asks for no personal information.</li>
        <li>Your scans are processed on your device and stored only on your device: in the app and in your iPhone Photos.</li>
        <li>Your photos never leave your device. Nothing you scan is uploaded.</li>
        <li>The app sends anonymous usage counts, like "a photo was saved", so I can see which features people use. These are not linked to you.</li>
        <li>If the app crashes, it sends an anonymous crash report so I can fix the bug. It says which version crashed and where in the app's code, and nothing about you or your photos.</li>
        <li>The app has no ads and does not track you across other apps or websites.</li>
      </ul>

      <h2>Camera</h2>

      <p>If you allow camera access, the app uses the camera while it is open to find and photograph your prints. The camera feed is processed on your device and is never recorded or sent anywhere. You can turn camera access off at any time in your device Settings, and still import photos you already took.</p>

      <h2>Photos you import</h2>

      <p>When you tap Import, iOS shows its own photo picker. The app can only see the photos you pick, and only to find the prints in them. It does not read the rest of your photo library.</p>

      <h2>Saving to your iPhone Photos</h2>

      <p>Every photo you save is also copied into your iPhone Photos. The first time, iOS asks whether Cherry may add photos. This permission only lets Cherry add new photos; it cannot see or change the photos already there. If you say no, your photos are still saved inside Cherry.</p>

      <h2>Anonymous usage statistics</h2>

      <p>To learn which features are used and which designs work better, the app sends short usage events to a server I run. Each event says what happened (for example "scan taken", "photos saved" or "app icon changed"), a number where it matters (such as how many prints were found), the time, and the app version.</p>

      <p>Events are tagged with a random ID that the app creates when it is first opened. It is not tied to your name, email, Apple ID, device ID or advertising ID, and it is not shared with anyone. It also lets the app show some people a different version of a feature, so I can compare which works better.</p>

      <p>Events never include your photos, what is in them, your location or your contacts. Like any website, the server can see the internet address a request comes from in order to answer it, but the app's usage data does not store it. This data is not sold, used for ads, or combined with data from other companies. Deleting the app deletes its random ID.</p>

      <h2>Information stored on your device</h2>

      <p>The following stay on your device only:</p>

      <ul>
        <li>The photos you save in the app, and smaller preview copies of them.</li>
        <li>Scans you have not saved yet, so they are still there if the app closes.</li>
        <li>App preferences, such as which app icon you picked.</li>
      </ul>

      <p>If you back up your iPhone with iCloud or a computer, this data is included in that backup, the same as for other apps. That backup is handled by Apple under its own privacy policy. Deleting the app removes all of this data from your device.</p>

      <h2>Sharing</h2>

      <p>If you share a photo from the app, iOS opens its share sheet and the photo goes only where you send it. The apps and people you share with have their own privacy practices.</p>

      <h2>Children's privacy</h2>

      <p>Cherry does not collect personal information from anyone, including children. The anonymous usage events and crash reports described above do not identify anyone.</p>

      <h2>Changes to this policy</h2>

      <p>If this policy changes, the updated version will be posted at this address with a new "last updated" date before that version of the app is released.</p>

      <h2>Contact</h2>

      <p>Questions about your privacy or this policy? Email <a href="mailto:me+cherry@deetercesler.com">me+cherry@deetercesler.com</a>.</p>
    </div>
    </div>
  )
}

export default CherryPrivacy
