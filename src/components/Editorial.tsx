import { editorial } from '../../shared/editorial.mjs';
type Route = keyof typeof editorial;

export default function Editorial({route}: {route: Route}) {
  return <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
    {editorial[route].map(section => <section key={section.heading} className="space-y-3">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{section.heading}</h2>
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {'examples' in section && section.examples?.map(([benglish,bengali,english]) => <dl key={benglish} className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-sm space-y-1">
        <div><dt className="inline font-semibold">Benglish: </dt><dd className="inline">{benglish}</dd></div>
        <div><dt className="inline font-semibold">Bengali: </dt><dd className="inline" lang="bn">{bengali}</dd></div>
        <div><dt className="inline font-semibold">English: </dt><dd className="inline">{english}</dd></div>
      </dl>)}
    </section>)}
  </div>;
}
