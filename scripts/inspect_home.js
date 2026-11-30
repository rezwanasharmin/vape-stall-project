async function main() {
  const res = await fetch('http://localhost:3001');
  const html = await res.text();
  console.log('HTML length:', html.length);
  
  const matches = [...html.matchAll(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)];
  console.log('Total links:', matches.length);
  for (const m of matches) {
    const href = m[1];
    const content = m[2];
    if (href.includes('pod-salt') || content.includes('shop-col-3') || content.includes('lost-mary') || content.includes('turbo')) {
      console.log('FOUND:');
      console.log('href:', href);
      console.log('content:', content.trim());
      console.log('==============');
    }
  }
}
main();
