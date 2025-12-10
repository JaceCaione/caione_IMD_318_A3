export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["icons/icon-128x128.png","icons/icon-144x144.png","icons/icon-152x152.png","icons/icon-192x192.png","icons/icon-256x256.png","icons/icon-384x384.png","icons/icon-48x48.png","icons/icon-512x512.png","icons/icon-72x72.png","icons/icon-96x96.png","manifest.json","robots.txt","service-worker.js"]),
	mimeTypes: {".png":"image/png",".json":"application/json",".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.B8P2M8Dh.js",app:"_app/immutable/entry/app.DpfhJoi-.js",imports:["_app/immutable/entry/start.B8P2M8Dh.js","_app/immutable/chunks/d1FxiRVo.js","_app/immutable/chunks/CoEBXLjR.js","_app/immutable/chunks/Dd4gSlz9.js","_app/immutable/entry/app.DpfhJoi-.js","_app/immutable/chunks/CoEBXLjR.js","_app/immutable/chunks/B_F92La7.js","_app/immutable/chunks/Bmuc3kg2.js","_app/immutable/chunks/Dd4gSlz9.js","_app/immutable/chunks/O49T3DLu.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
