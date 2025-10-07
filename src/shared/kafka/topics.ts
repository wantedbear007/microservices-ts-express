export type KafkaTopicKey =
  | 'UserAccountCreated'
  | 'DeveloperAccountCreated'
  | 'UserAccountDeletionRequested'
  | 'DeveloperAccountDeletionRequested'
  | 'UserProfileUpdated'
  | 'UserUpdated'
  | 'UserDeleted'
  | 'AppRatingSubmitted'
  | 'AppReviewModerated'
  | 'CategoryCreated'
  | 'CategoryUpdated'
  | 'CategoryDeleted'
  | 'AppListingCreated'
  | 'AppListingRemoved'
  | 'AppUpdateSubmitted'
  | 'AppVerificationSubmitted'
  | 'AppVerificationStatusUpdated'
  | 'AppUnlisted'
  | 'AppSubmissionApproved'
  | 'MessageBroadcasted'
  | 'UserReportReceived'
  | 'SupportRequestReviewed'
  | 'AccountDeletionReviewed'
  | 'TransactionLimitSet'
  | 'SupportTicketCreated'
  | 'BugReported'
  | 'FeatureRequested'
  | 'AppUninstalled'
  | 'AdminReferralCodeCreated';

// 🔹 Actual topic values used in Kafka
export const KafkaTopics: Record<KafkaTopicKey, string> = {
  // AuthService
  UserAccountCreated: 'auth.user.account.created',
  DeveloperAccountCreated: 'auth.developer.account.created',
  UserAccountDeletionRequested: 'auth.user.account.deletion.requested',
  DeveloperAccountDeletionRequested: 'auth.developer.account.deletion.requested',
  UserProfileUpdated: 'auth.user.profile.updated',
  UserUpdated: 'auth.user.updated',
  UserDeleted: 'auth.user.deleted',

  // AppStoreService
  AppRatingSubmitted: 'store.app.rating.submitted',
  AppReviewModerated: 'store.app.review.moderated',
  CategoryCreated: 'store.category.created',
  CategoryUpdated: 'store.category.updated',
  CategoryDeleted: 'store.category.deleted',

  // AppManagementService
  AppListingCreated: 'mgmt.app.listing.created',
  AppListingRemoved: 'mgmt.app.listing.removed',
  AppUpdateSubmitted: 'mgmt.app.update.submitted',
  AppVerificationSubmitted: 'mgmt.app.verification.submitted',
  AppVerificationStatusUpdated: 'mgmt.app.verification.status.updated',
  AppUnlisted: 'mgmt.app.unlisted',

  // AdminService
  AppSubmissionApproved: 'admin.app.submission.approved',
  MessageBroadcasted: 'admin.message.broadcasted',
  UserReportReceived: 'admin.user.report.received',
  SupportRequestReviewed: 'admin.support.request.reviewed',
  AccountDeletionReviewed: 'admin.account.deletion.reviewed',

  // WalletService
  TransactionLimitSet: 'wallet.transaction.limit.set',

  // SupportService
  SupportTicketCreated: 'support.ticket.created',
  BugReported: 'support.app.bug.reported',
  FeatureRequested: 'support.app.feature.requested',

  // UserAppManager
  AppUninstalled: 'uam.app.uninstalled',

  // ReferralService
  AdminReferralCodeCreated: 'referral.admin.code.created',
};
