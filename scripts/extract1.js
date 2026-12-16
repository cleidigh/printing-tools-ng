// download Thunderbird locale xpis

async function main() {
  console.log("Download Locale XPIs");

  const { exec } = require('child_process');
  //import exec  from 'child_process';
  const _7z = require('7zip-min');
const fs = require('node:fs/promises');


  const outputBase = './scratch/localeT/';
  const options = {
    // see options below
  };

  // full locale set
  let locales = ['ja', 'ca', 'da', 'de', 'el', 'en-US', 'es-ES', 'fi', 'fr', 'gl', 'hu',
    'hy-AM', 'it', 'ko', 'nl', 'nb-NO', 'pl', 'pt-PT', 'ru', 'sk', 'sl', 'sv-SE', 'uk', 'zh-CN', 'zh-TW'];

  locales = ["en-US"]

  var lcnt = 0;
  var ecnt = 0;

  for (const locale of locales) {
    let srcArch = `${locale}.xpi`;
    console.log("extracting : ", srcArch);
    let output = `.\\${locale}\\mime.properties`;
    let exfile = `chrome\\${locale}\\locale\\${locale}\\messenger\\mime.properties`;
    let rv = await _7z.unpackSome(`${srcArch}`, [`${exfile}`], `.\\${locale}-src`);
    console.log(rv)

    let file = await fs.readFile(`.\\${locale}-src\\${exfile}`, {encoding: "utf8"});
    console.log(file)

    let subjectM = file.match(/1000=.*?\n/)
      lcnt++;

      //console.log(`stdout: ${stdout}`);
      //console.error(`stderr: ${stderr}`);
    }



while (ecnt < locales.length - 1) {
  await new Promise(r => setTimeout(r, 100));
}

console.log('Finished Downloading: ', lcnt);

}

(async () => {
  await main();
})();



/*
node ..\..\scripts\extract1.js
cd ..
p
ales.js 140.0.1

*/
