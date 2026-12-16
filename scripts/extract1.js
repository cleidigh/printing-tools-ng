// download Thunderbird locale xpis

async function main() {
  console.log("Download Locale XPIs");

  const { exec } = require('child_process');
  //import exec  from 'child_process';
  const _7z = require('7zip-min');


  const outputBase = './scratch/localeT/';
  const options = {
    // see options below
  };

  // full locale set
  let locales = ['ja', 'ca', 'da', 'de', 'el', 'en-US', 'es-ES', 'fi', 'fr', 'gl', 'hu',
    'hy-AM', 'it', 'ko', 'nl', 'nb-NO', 'pl', 'pt-PT', 'ru', 'sk', 'sl', 'sv-SE', 'uk', 'zh-CN', 'zh-TW'];


  var lcnt = 0;
  var ecnt = 0;

  for (const localeNameFull of locales) {
    let srcArch = `${localeNameFull}.xpi`;
    console.log("extracting : ", srcArch);
    let output = `.\\${localeNameFull}\\mime.properties`;

      await _7z.unpackSome(`${srcArch}`, ['chrome\\en-US\\locale\\en-US\\messenger\\mime.properties'], `.\\${localeNameFull}\\mime.properties`);
      ecnt++;
      if (0) {
        console.error(`exec error: ${error}`);
        return;
      }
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
node ../.Moooscripts/extract1.js
cd ..
p
ales.js 140.0.1

*/
