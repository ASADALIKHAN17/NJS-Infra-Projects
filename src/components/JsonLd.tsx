export function JsonLd({data}: {data: unknown}) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON cannot break out of the script tag.
      dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, '\\u003c')}}
    />
  );
}
