import {createServer} from 'vite';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {readFile,writeFile} from 'node:fs/promises';

const server = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom',optimizeDeps:{noDiscovery:true}});
try {
  const {default:App} = await server.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(createElement(App));
  const html = await readFile('dist/index.html','utf8');
  if(!html.includes('<div id="root"></div>') || !markup.includes('id="services"')) throw Error('Missing page content');
  await writeFile('dist/index.html',html.replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>'));
} finally { await server.close(); }
