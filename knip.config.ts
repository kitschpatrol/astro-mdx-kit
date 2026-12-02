import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	ignoreDependencies: [
		'modern-web-guidance', // Skills only
	],
	ignoreFiles: ['playground-*/**/*'],
})
