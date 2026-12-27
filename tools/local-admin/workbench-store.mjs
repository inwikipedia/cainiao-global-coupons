import {createHash} from 'node:crypto';
import {homedir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export function workbenchStore(root=fileURLToPath(new URL('../../',import.meta.url))){
  const key=createHash('sha256').update(path.resolve(root)).digest('hex').slice(0,12);
  const home=process.env.LOCALAPPDATA||path.join(homedir(),'.local','state');
  return path.join(process.env.CAINIAO_ADMIN_STATE||path.join(home,'CainiaoWorkbench'),key);
}
