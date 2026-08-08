export interface SubscriptionInfo {
  planName?: string;
  price?: number;
  currency?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  autoRenew?: boolean;
  isPremium?: boolean;
  isExpired?: boolean;
  daysRemaining?: number;
  premium?: boolean;
}

export interface TopicMasteryItem {
  topicId: number;
  topicName: string;
  levelId: number;
  levelName: string;
  categoryId: number;
  categoryName: string;
  scorePercentage: number;
  isMastered: boolean;
}

export interface TopicMastery {
  masteredTopics: TopicMasteryItem[];
  practiceAgainTopics: TopicMasteryItem[];
  masteredCount: number;
  practiceAgainCount: number;
}

export interface UserProfile {
  userId: number;
  email: string;
  fullName: string;
  username: string;
  gender?: string;
  birthDate?: string;
  language?: string;
  profilePictureUrl?: string;
  authProvider?: string;
  roles?: string[];
  permissions?: string[];
  createdAt?: string;
  lastLoginAt?: string;
  hasUsedFreeTrial?: boolean;
  vehicleCategoryId?: number;
  vehicleCategoryName?: string;
  vehicleCategoryCode?: string;
  levelId?: number;
  levelName?: string;
  subscription?: SubscriptionInfo;
  topicMastery?: TopicMastery;
  xpReward?: number;
  streaks?: number;
  testReadiness?: number;
  understanding?: number;
  practiceTime?: number;
  isPracticalMode?: boolean;
  isVerified?: boolean;
  isQuickRegistration?: boolean;
}
