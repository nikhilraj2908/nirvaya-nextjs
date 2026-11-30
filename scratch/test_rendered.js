async function test() {
  const res = await fetch('http://localhost:3000/article/computer-vision-syndrome-digital-eye-strain-prevention');
  const html = await res.text();
  const sIdx = html.indexOf('id="symptoms"');
  if (sIdx !== -1) {
    console.log('--- SYMPTOMS RENDERED ---');
    console.log(html.slice(sIdx - 10, sIdx + 400));
  }
  const qIdx = html.indexOf('id="why-does-it-happen"');
  if (qIdx !== -1) {
    console.log('--- WHY DOES IT HAPPEN RENDERED ---');
    console.log(html.slice(qIdx - 120, qIdx + 400));
  }
}
test();
