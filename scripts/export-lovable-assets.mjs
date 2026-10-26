// Bundle the real files behind Lovable asset pointers into the Netlify deploy.
// Existing assets come from the last Netlify deploy; new assets fall back to Lovable.
import { execFileSync } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const origins = [
  'https://seagull-band.netlify.app',
    'https://seagull-coastal-majesty.lovable.app',
    ];
    const prefix = '/__l5e/assets-v1/';
    const publicRoot = path.resolve('public');
    const files = execFileSync('git', ['ls-files', '-z', '--', '*.asset.json'], { encoding: 'utf8' }).split('\0').filter(Boolean);
    const assets = new Map();
    for (const file of files) {
      const asset = JSON.parse(await readFile(file, 'utf8'));
        if (typeof asset.url === 'string' && asset.url.startsWith(prefix)) assets.set(asset.url, asset);
        }
        if (!assets.size) throw new Error('No Lovable asset pointers found');
        const queue = [...assets.values()];
        const failures = [];
        let completed = 0;
        async function worker() {
          while (queue.length) {
              const asset = queue.shift();
                  const destination = path.resolve(publicRoot, '.' + decodeURIComponent(asset.url));
                      if (!destination.startsWith(publicRoot + path.sep)) throw new Error('Invalid asset path');
                          let failure;
                              for (const origin of origins) {
                                    try {
                                            const response = await fetch(new URL(asset.url, origin), { signal: AbortSignal.timeout(120000) });
                                                    if (!response.ok || !response.body) throw new Error(origin + ': HTTP ' + response.status);
                                                            if ((response.headers.get('content-type') || '').includes('text/html')) throw new Error(origin + ': returned HTML');
                                                                    await mkdir(path.dirname(destination), { recursive: true });
                                                                            await pipeline(Readable.fromWeb(response.body), createWriteStream(destination));
                                                                                    if (!(await stat(destination)).size) throw new Error('Empty asset');
                                                                                            failure = undefined;
                                                                                                    console.log('Asset ' + (++completed) + '/' + assets.size + ': ' + asset.original_filename);
                                                                                                            break;
                                                                                                                  } catch (error) {
                                                                                                                          failure = error;
                                                                                                                                }
                                                                                                                                    }
                                                                                                                                        if (failure) failures.push(asset.url + ': ' + failure.message);
                                                                                                                                          }
                                                                                                                                          }
                                                                                                                                          await Promise.all(Array.from({ length: 6 }, worker));
                                                                                                                                          if (failures.length) throw new Error('Asset export failed:\n' + failures.join('\n'));
                                                                                                                                          console.log('Bundled ' + completed + ' assets for Netlify');
                                                                                                                                          
