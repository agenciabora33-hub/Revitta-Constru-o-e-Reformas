/**
 * Script to submit canonical URLs to IndexNow API (Bing, Yandex, Seznam, Naver)
 * Usage: npx tsx scripts/indexnow.ts
 */

const HOST = 'revittacaxias.com.br';
const KEY = 'revitta88c42a59a72e413ba0c31d683a9926df';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URLS = [
  `https://${HOST}/`,
  `https://${HOST}/reformas-residenciais-caxias-do-sul/`,
  `https://${HOST}/reformas-comerciais-empresariais-caxias-do-sul/`,
  `https://${HOST}/reformas-manutencao-industrial-caxias-do-sul/`,
  `https://${HOST}/manutencao-predial-condominios-caxias-do-sul/`,
  `https://${HOST}/conserto-reparo-telhados-calhas-caxias-do-sul/`,
  `https://${HOST}/colocacao-porcelanato-revestimentos-caxias-do-sul/`,
  `https://${HOST}/instalacao-piso-vinilico-laminado-caxias-do-sul/`,
  `https://${HOST}/pintura-residencial-comercial-caxias-do-sul/`,
  `https://${HOST}/pintura-predial-industrial-caxias-do-sul/`,
  `https://${HOST}/eletricista-instalacao-manutencao-caxias-do-sul/`,
  `https://${HOST}/encanador-hidraulica-caca-vazamentos-caxias-do-sul/`,
  `https://${HOST}/alvenaria-construcao-ampliacoes-caxias-do-sul/`,
  `https://${HOST}/comparacao-reformas-caxias-do-sul/`,
  `https://${HOST}/ia/`,
  `https://${HOST}/bio/`,
  `https://${HOST}/trabalhe-conosco/`
];

async function submitIndexNow() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URLS
  };

  console.log(`[IndexNow] Submitting ${URLS.length} canonical URLs to api.indexnow.org...`);

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    console.log(`[IndexNow] Response status: ${res.status} ${res.statusText}`);
    if (res.status === 200 || res.status === 202) {
      console.log('[IndexNow] URLs submitted successfully!');
    } else {
      const text = await res.text();
      console.warn('[IndexNow] Non-200 response:', text);
    }
  } catch (err) {
    console.error('[IndexNow] Error submitting to IndexNow:', err);
  }
}

submitIndexNow();
