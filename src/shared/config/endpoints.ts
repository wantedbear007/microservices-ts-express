export enum ServiceNames {
	AUTH = '/auth',
	APP_STORE = '/appstore',
	APP_MANAGEMENT = '/appmanagement',
	ADMIN = '/admin',
	WALLET = '/wallet',
	SUPPORT = '/support',
	USER_APP_MANAGER = '/userapps',
	REFERRAL = '/referral',
}

export const endpoints = {
	ServiceNames,
	Endpoints: {
		[ServiceNames.AUTH]: [
			"registerUserAccount",
			"registerDeveloperAccount",
			"createUser",
			"createAccount",
			"requestUserAccountDeletion",
			"requestDeveloperAccountDeletion",
			"getUserProfile",
			"updateUserProfile",
			"getAllUsers",
			"updateUser",
			"deleteUser"
		],
		[ServiceNames.APP_STORE]: [
			"fetchAppsByCategory",
			"searchAppsByKeyword",
			"getHomeScreenContent",
			"getAppById",
			"getAppDetails",
			"getAppDataById",
			"getAppDeveloperDetails",
			"getAppRatingSummary",
			"submitAppRating",
			"getAppLicenseInfo",
			"getAppCategories",
			"createAppCategory",
			"updateAppCategory",
			"deleteAppCategory",
			"moderateAppReviews"
		],
		[ServiceNames.APP_MANAGEMENT]: [
			"createAppListing",
			"removeAppListing",
			"getMyAppListings",
			"getMyAppReviews",
			"submitAppUpdate",
			"unlistApp",
			"submitAppForVerification",
			"getAppVerificationStatus",
			"getAppsMatrixSummary",
			"getAppMatrixDetail"
		],
		[ServiceNames.ADMIN]: [
			"approveAppSubmission",
			"getAppMetadata",
			"getUserReports",
			"getAllSupportRequests",
			"getAccountDeletionRequests",
			"broadcastMessageToUsers",
			"broadcastMessageToDevelopers",
			"getUserAdminNotes",
			"addUserAdminNote"
		],
		[ServiceNames.WALLET]: [
			"getUserWallets",
			"getLinkedAccounts",
			"setWalletTransactionLimit",
			"getWalletTransactionLimit"
		],
		[ServiceNames.SUPPORT]: [
			"submitSupportTicket",
			"submitAppBugReport",
			"submitAppFeatureRequest",
			"createSupportTicket",
			"getMySupportTickets",
			"getUserFeatureRequests"
		],
		[ServiceNames.USER_APP_MANAGER]: [
			"getUserInstalledApps",
			"uninstallApp",
			"getUserDataOverview"
		],
		[ServiceNames.REFERRAL]: [
			"createAdminReferralCode"
		]
	}
};
