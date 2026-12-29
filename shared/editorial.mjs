// Editorial guidance shared by the interactive pages and the build-time HTML.
export const editorial = {
  '/': [
    { heading: 'How to use the translator', paragraphs: [
      'Choose Text for a written message. Select Benglish or Bengali as the input and English as the output, or choose English input with Benglish or Bengali output. Type a short message, review the automatic result, then copy it when you are happy with its meaning.',
      'Voice mode uses your browser microphone and speech recognition when available. Check the recognized words before using them. Common exact phrases work locally after the app loads; other translations require an internet connection and may be limited by the daily AI quota.'
    ] },
    { heading: 'Benglish, Bengali and English in everyday messages', examples: [
      ['ami office e jachhi', 'আমি অফিসে যাচ্ছি', 'I am going to the office.'],
      ['ekto opekkha koro', 'একটু অপেক্ষা করো', 'Please wait a moment.'],
      ['kaj ta sesh hoyeche', 'কাজটা শেষ হয়েছে', 'The work is finished.']
    ], paragraphs: ['These examples are included in the local phrase dictionary. Try the Benglish or Bengali text as input to see a result without using the online AI quota. Benglish uses Roman letters to represent Bengali pronunciation; English translation expresses the meaning in another language.'] },
    { heading: 'Check the meaning before sending', paragraphs: [
      'Bengali address forms carry different levels of familiarity: tumi is familiar and apni is respectful. A translation may miss this distinction, especially in short messages. Include the surrounding context and check names, dates, numbers and tone.',
      'Do not enter account passwords, one-time codes, private conversations or other sensitive information. Online translation may send text and recent context to service providers. Use Clear Context or reload to reset conversation context, and ask a fluent speaker to review important translations.'
    ] }
  ],
  '/about': [
    { heading: 'Why spelling and context both matter', paragraphs: [
      'Romanized Bengali has no single standard for everyday typing. For example, bhalo and valo can both represent ভালো (good). A word may have several spellings, and a spelling can also be interpreted in more than one way.',
      'The word kal can refer to either yesterday or tomorrow. Compare the two sentences below: jabo expresses future action, while gechhilam expresses a past action.'
    ], examples: [
      ['ami kal office e jabo', 'আমি কাল অফিসে যাব', 'I will go to the office tomorrow.'],
      ['ami kal office e gechhilam', 'আমি কাল অফিসে গিয়েছিলাম', 'I went to the office yesterday.']
    ] },
    { heading: 'What the software can and cannot do', paragraphs: [
      'Benglishify first checks a small local phrase dictionary, then can use an online dictionary lookup and Cloudflare Workers AI for other messages. Grammar suggestions are optional. The service is intended for everyday communication, not certified translation.',
      'An unknown spelling is not necessarily incorrect, and dialect, humor, sarcasm and respect can be missed. If the service is unavailable or the quota is exhausted, try a known local phrase or return later. Corrections are submitted only when you choose to send them.'
    ] }
  ],
  '/install': [
    { heading: 'Android and iPhone browser shortcut', paragraphs: [
      'Android: open https://benglishify.in in Chrome, choose its three-dot menu, then Add to Home screen if offered. Confirm the name and open the shortcut from your home screen.',
      'iPhone: open the website in Safari, tap Share, choose Add to Home Screen if available, and tap Add. Menu wording varies by browser and operating system version.',
      'If the option is missing, bookmark the site instead. A home screen shortcut is not a native Play Store or App Store application. It does not guarantee that the website can load without internet access.'
    ] },
    { heading: 'Chrome extension preview and permissions', paragraphs: [
      'The unpacked Chrome extension is a development preview, not a confirmed Chrome Web Store listing. With trusted project files, open chrome://extensions/, enable Developer mode, select Load unpacked, and choose the extension folder.',
      'Leave hover and automatic page translation disabled on confidential pages. These optional features may send page text for online translation. Read the privacy policy before enabling them. To remove the preview, open the browser extension settings and choose Remove.'
    ] }
  ]
};
