// AuthService
export interface UserAccountCreated {
  userId: string;
  email: string;
  createdAt: string;
}

export interface DeveloperAccountCreated {
  devId: string;
  email: string;
}

export interface AccountDeletionRequested {
  accountId: string;
  reason: string;
}

export interface UserProfileUpdated {
  userId: string;
  fieldsUpdated: string[];
}

export interface UserUpdated {
  userId: string;
  updatedFields: Record<string, any>;
}

export interface UserDeleted {
  userId: string;
}

// AppStoreService
export interface AppRatingSubmitted {
  appId: string;
  userId: string;
  rating: number;
  review?: string;
}

export interface AppReviewModerated {
  reviewId: string;
  status: 'approved' | 'rejected';
  moderatedBy: string;
}

export interface AppCategoryEvent {
  categoryId: string;
  name: string;
  performedBy: string;
}

// AppManagementService
export interface AppListingCreated {
  appId: string;
  devId: string;
}

export interface AppListingRemoved {
  appId: string;
}

export interface AppUpdateSubmitted {
  appId: string;
  version: string;
  changelog: string;
}

export interface AppVerificationSubmitted {
  appId: string;
  submittedBy: string;
}

export interface AppVerificationStatusUpdated {
  appId: string;
  status: 'approved' | 'rejected';
  reviewedBy: string;
}

export interface AppUnlisted {
  appId: string;
  reason: string;
}

// AdminService
export interface AppSubmissionApproved {
  appId: string;
  reviewedBy: string;
}

export interface BroadcastMessage {
  message: string;
  target: 'users' | 'developers';
}

export interface UserReportReceived {
  reportId: string;
  submittedBy: string;
}

export interface SupportRequestReviewed {
  requestId: string;
  action: 'resolved' | 'rejected';
}

export interface AccountDeletionReviewed {
  accountId: string;
  approved: boolean;
}

// WalletService
export interface WalletTransactionLimitSet {
  userId: string;
  limit: number;
}

// SupportService
export interface SupportTicketCreated {
  userId: string;
  subject: string;
  description: string;
}

export interface AppBugReported {
  appId: string;
  userId: string;
  description: string;
}

export interface AppFeatureRequested {
  appId: string;
  userId: string;
  feature: string;
}

// UserAppManager
export interface AppUninstalled {
  userId: string;
  appId: string;
}

// ReferralService
export interface ReferralAdminCodeCreated {
  code: string;
  createdBy: string;
  createdAt: string;
}
