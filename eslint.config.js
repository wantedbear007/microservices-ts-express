const prettier = require('eslint-plugin-prettier');
const security = require('eslint-plugin-security'); // Add this line

module.exports = [
	{
		files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
		languageOptions: {
			ecmaVersion: 2021,
			sourceType: 'module',
		},
		plugins: {
			prettier,
			security, // Add security plugin here
		},
		rules: {
			'prettier/prettier': 'error',
			semi: ['warn', 'always'],
			'no-console': 'warn', // Warn on console usage
			'no-debugger': 'error', // Disallow debugger statements
			'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], // Disallow unused variables, allow _ for unused args
			eqeqeq: ['error', 'always'], // Require === and !==
			curly: 'error', // Require curly braces for all control statements
			'no-var': 'error', // Require let or const instead of var
			'prefer-const': 'error', // Prefer const for variables that are never reassigned
			'consistent-return': 'error', // Require return statements to either always or never specify values
			'no-unsafe-finally': 'error', // Disallow control flow statements in finally blocks
			'no-process-exit': 'error', // Disallow process.exit()
			'callback-return': 'error', // Enforce return after callback
			'handle-callback-err': ['error', '^err'], // Enforce error handling in callbacks
			'no-path-concat': 'error', // Disallow string concatenation with __dirname and __filename
			'security/detect-object-injection': 'warn', // Warn on object injection (requires eslint-plugin-security)
		},
	},
];
