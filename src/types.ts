/**
 * TypeScript definitions for Customer Segmentation and Analytical Clustering
 */

export interface Customer {
  id: string;
  name: string;
  avatar: string;
  age: number; // demographic
  gender: 'Male' | 'Female'; // demographic
  annualIncome: number; // demographic, in $k
  spendingScore: number; // behavioral, index 1-100
  transactionVolume: number; // behavioral, purchases per year
  averageOrderValue: number; // behavioral, order size in $
  lastActive: number; // behavioral, days since last purchase
  preferredCategory: 'Fashion' | 'Electronics' | 'Home' | 'Groceries' | 'Beauty' | 'Sports';
  region: 'North' | 'South' | 'East' | 'West';
}

export type NumericFeature = 'age' | 'annualIncome' | 'spendingScore' | 'transactionVolume' | 'averageOrderValue' | 'lastActive';

export interface ClusterInfo {
  id: number;
  name: string;
  color: string;
  size: number;
  percentage: number;
  preferredCategory: string;
  features: {
    [key in NumericFeature]: {
      mean: number;
      min: number;
      max: number;
    }
  } & {
    genderShare: {
      male: number;
      female: number;
    }
  };
  sampleCustomers: Customer[];
}

export interface ClusteringResult {
  clusters: ClusterInfo[];
  inertia: number; // sum of squared distances to centroids (good for Elbow analysis)
  iterations: number;
  history: Array<{
    centroids: Array<{ id: number; coordinates: Record<NumericFeature, number> }>;
    assignments: Record<string, number>; // customerId -> clusterId
  }>;
  assignments: Record<string, number>; // final mapping: customerId -> clusterId
}

export interface ElbowDataPoint {
  k: number;
  inertia: number;
}
