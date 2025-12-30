
export default {
  basePath: '/pizza',
  supportedLocales: {
  "ru-RU": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
