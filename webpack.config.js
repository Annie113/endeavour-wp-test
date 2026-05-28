/**
 * Minimal webpack config extending @wordpress/scripts defaults.
 *
 * Builds:
 * - web/app/themes/eds-theme/src/js/index.js → build/eds-theme.js + build/eds-theme.css
 *
 */

const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const BrowserSyncPlugin = require( 'browser-sync-webpack-plugin' );
const path = require( 'path' );

const themeSrc = path.resolve( __dirname, 'web/app/themes/eds-theme/src' );
const themeBuild = path.resolve( __dirname, 'web/app/themes/eds-theme/build' );

// Remove the RTL CSS plugin from the default @wordpress/scripts plugins.
const filteredPlugins = defaultConfig.plugins.filter(
	( plugin ) => plugin.constructor.name !== 'RtlCssPlugin'
);

/**
 * Add Sass deprecation warning suppression to sass-loader rules.
 *
 * TODO: Remove this suppression after upgrading to Bootstrap 6,
 * since Bootstrap 5 still relies on deprecated Sass @import internals.
 *
 * @param {Array<object>} rules Webpack rules.
 * @return {Array<object>} Updated webpack rules.
 */
function withSassWarningSuppression( rules ) {
	return rules.map( ( rule ) => {
		if ( Array.isArray( rule.oneOf ) ) {
			return {
				...rule,
				oneOf: withSassWarningSuppression( rule.oneOf ),
			};
		}

		if ( ! Array.isArray( rule.use ) ) {
			return rule;
		}

		return {
			...rule,
			use: rule.use.map( ( useEntry ) => {
				if (
					! useEntry ||
					typeof useEntry !== 'object' ||
					! useEntry.loader ||
					! useEntry.loader.includes( 'sass-loader' )
				) {
					return useEntry;
				}

				return {
					...useEntry,
					options: {
						...( useEntry.options || {} ),
						sassOptions: {
							...( useEntry.options?.sassOptions || {} ),
							quietDeps: true,
							silenceDeprecations: [
								'import',
								'global-builtin',
								'color-functions',
								'legacy-js-api',
							],
						},
					},
				};
			} ),
		};
	} );
}

module.exports = {
	...defaultConfig,
	entry: {
		'eds-theme': path.join( themeSrc, 'js/index.js' ),
		'blocks/team-member-card/index': path.join(
			themeSrc,
			'blocks/team-member-card/index.js'
		),
	},
	output: {
		...defaultConfig.output,
		path: themeBuild,
	},
	module: {
		...defaultConfig.module,
		rules: withSassWarningSuppression( defaultConfig.module.rules ),
	},
	devServer: {
		...defaultConfig.devServer,
		hot: false,
		liveReload: true,
	},
	plugins: [
		...filteredPlugins,
		new BrowserSyncPlugin( {
			port: 3000,
			proxy: false,
			open: false,
			injectChanges: false,
			logSnippet: false,
			snippet: false,
			files: [
				'web/app/themes/eds-theme/**/*',
				'!web/app/themes/eds-theme/build/**/*',
			],
		} ),
	],
};
