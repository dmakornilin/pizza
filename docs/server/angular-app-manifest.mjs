
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/pizza/',
  locale: "ru-RU",
  routes: [
  {
    "renderMode": 2,
    "route": "/pizza"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BXMNZM72.js",
      "chunk-FWZP6B3O.js"
    ],
    "route": "/pizza/about"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-VNE7V3QH.js"
    ],
    "route": "/pizza/products"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-77YIXFQT.js",
      "chunk-FWZP6B3O.js"
    ],
    "route": "/pizza/order"
  },
  {
    "renderMode": 2,
    "redirectTo": "/pizza",
    "route": "/pizza/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 29614, hash: 'b8b940e912ac928ce879e0ead1251a21234c9f786aa5053854c214f6bc43b9c5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17282, hash: '9bf3dd3c9eb7a5c43968126000b6624611f2252f060e6e6b7aa6ce09480d9974', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'order/index.html': {size: 240, hash: 'a6f697f1188d122916e096f8af04bde5d2edeb86f4e1edc2314650c0631f3535', text: () => import('./assets-chunks/order_index_html.mjs').then(m => m.default)},
    'products/index.html': {size: 240, hash: 'a6f697f1188d122916e096f8af04bde5d2edeb86f4e1edc2314650c0631f3535', text: () => import('./assets-chunks/products_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 58576, hash: '0a45e3689d162e852b3f5ac623789d617ff11c4b4c741d3dffc3f6e8b25c280a', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'index.html': {size: 56744, hash: 'a603b4c83ce4000edc1e91050a3405c5d7e3109acb7facd20439e80eade6ee88', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-T4ZYA4P2.css': {size: 235792, hash: 'umBu+OTo/SQ', text: () => import('./assets-chunks/styles-T4ZYA4P2_css.mjs').then(m => m.default)}
  },
};
