import { Customer, NumericFeature, ClusteringResult, ClusterInfo, ElbowDataPoint } from './types';

// Standard cluster colors for CSS & SVGs
export const CLUSTER_COLORS = [
  '#6366F1', // Indigo
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EC4899', // Pink
  '#3B82F6', // Blue
  '#8B5CF6', // Purple
  '#EF4444', // Red
  '#14B8A6'  // Teal
];

// Human archetype name suggestions if the Gemini API isn't called or as placeholders
const GENERAL_ARCHETYPES = [
  "High-Value Superstars",
  "Dormant Premium Buyers",
  "Emerging Young Spenders",
  "Regular Value Families",
  "Bargain Seekers",
  "Conservative Seniors",
  "Niche Casual buyers"
];

/**
 * Standard Z-Score normalization math to prevent large scale features (e.g. Order Value $15-$700) 
 * from drowning out smaller scale features (e.g. Age, 18-80).
 */
function normalizeData(
  customers: Customer[], 
  featuresToNormalize: NumericFeature[]
): {
  normalized: Record<string, Record<NumericFeature, number>>;
  means: Record<NumericFeature, number>;
  stdevs: Record<NumericFeature, number>;
} {
  const normalized: Record<string, Record<NumericFeature, number>> = {};
  const means: Record<NumericFeature, number> = {} as any;
  const stdevs: Record<NumericFeature, number> = {} as any;

  // 1. Calculate means
  featuresToNormalize.forEach(f => {
    const sum = customers.reduce((acc, c) => acc + c[f], 0);
    means[f] = sum / customers.length;
  });

  // 2. Calculate standard deviations
  featuresToNormalize.forEach(f => {
    const variance = customers.reduce((acc, c) => acc + Math.pow(c[f] - means[f], 2), 0) / customers.length;
    stdevs[f] = Math.sqrt(variance) || 1e-5; // Prevent division by 0
  });

  // 3. Project to Z-Scores
  customers.forEach(c => {
    normalized[c.id] = {} as any;
    featuresToNormalize.forEach(f => {
      normalized[c.id][f] = (c[f] - means[f]) / stdevs[f];
    });
  });

  return { normalized, means, stdevs };
}

/**
 * Calculates Euclidean distance between two coordinate objects
 */
function calculateDistance(
  p1: Record<NumericFeature, number>, 
  p2: Record<NumericFeature, number>, 
  features: NumericFeature[]
): number {
  let sumSq = 0;
  for (let i = 0; i < features.length; i++) {
    const f = features[i];
    sumSq += Math.pow((p1[f] || 0) - (p2[f] || 0), 2);
  }
  return Math.sqrt(sumSq);
}

/**
 * Z-score normalized K-Means implementation with full iteration history tracker
 */
export function runKMeans(
  customers: Customer[],
  k: number,
  features: NumericFeature[],
  maxIterations: number = 20,
  seedMode: 'random' | 'spread' = 'spread'
): ClusteringResult {
  if (customers.length === 0) {
    return { clusters: [], inertia: 0, iterations: 0, history: [], assignments: {} };
  }

  // Define actual numeric features to support distance math
  const allFeatures: NumericFeature[] = ['age', 'annualIncome', 'spendingScore', 'transactionVolume', 'averageOrderValue', 'lastActive'];
  
  // Normalize the customer dataset
  const { normalized, means, stdevs } = normalizeData(customers, allFeatures);

  // Initialize centroids in normal spaces
  let centroids: Array<{ id: number; coordinates: Record<NumericFeature, number> }> = [];

  if (seedMode === 'random') {
    // Pick k random customer coordinates
    const shuffled = [...customers].sort(() => 0.5 - Math.random());
    for (let i = 0; i < Math.min(k, shuffled.length); i++) {
      centroids.push({
        id: i,
        coordinates: { ...normalized[shuffled[i].id] }
      });
    }
  } else {
    // Spread initialization (K-Means++ style heuristic):
    // First centroid is chosen randomly
    const firstIdx = Math.floor(Math.random() * customers.length);
    centroids.push({
      id: 0,
      coordinates: { ...normalized[customers[firstIdx].id] }
    });

    // Choose remaining k-1 centroids by picking points furthest from existing centroids
    for (let cIdx = 1; cIdx < k; cIdx++) {
      let maxDist = -1;
      let nextCentroidCoord: Record<NumericFeature, number> = {} as any;

      customers.forEach(cust => {
        // Find minimum distance of this customer to any current centroid
        let minDistToCentroids = Infinity;
        centroids.forEach(cent => {
          const d = calculateDistance(normalized[cust.id], cent.coordinates, features);
          if (d < minDistToCentroids) minDistToCentroids = d;
        });

        if (minDistToCentroids > maxDist) {
          maxDist = minDistToCentroids;
          nextCentroidCoord = { ...normalized[cust.id] };
        }
      });

      centroids.push({
        id: cIdx,
        coordinates: nextCentroidCoord
      });
    }
  }

  const history: ClusteringResult['history'] = [];
  let assignments: Record<string, number> = {};
  let iterations = 0;
  let converged = false;

  while (iterations < maxIterations && !converged) {
    const nextAssignments: Record<string, number> = {};
    
    // Save state before this iteration update
    history.push({
      centroids: JSON.parse(JSON.stringify(centroids)),
      assignments: { ...assignments }
    });

    // 1. Assign customers to nearest centroid
    customers.forEach(c => {
      let closestId = -1;
      let minDist = Infinity;
      const cNorm = normalized[c.id];

      centroids.forEach(cent => {
        const d = calculateDistance(cNorm, cent.coordinates, features);
        if (d < minDist) {
          minDist = d;
          closestId = cent.id;
        }
      });

      nextAssignments[c.id] = closestId;
    });

    // 2. Compute new centroids based on average of assignments
    let hasMoved = false;
    const nextCentroids = centroids.map(cent => {
      const assignedCusts = customers.filter(c => nextAssignments[c.id] === cent.id);
      
      if (assignedCusts.length === 0) {
        // If a centroid has no points, keep its coordinates (or reseed)
        return cent;
      }

      const nextCoords: Record<NumericFeature, number> = {} as any;
      allFeatures.forEach(f => {
        const sum = assignedCusts.reduce((acc, c) => acc + normalized[c.id][f], 0);
        nextCoords[f] = sum / assignedCusts.length;
      });

      // Calculate shift to check convergence
      const movement = calculateDistance(cent.coordinates, nextCoords, features);
      if (movement > 0.001) {
        hasMoved = true;
      }

      return {
        id: cent.id,
        coordinates: nextCoords
      };
    });

    assignments = nextAssignments;
    centroids = nextCentroids;
    iterations++;

    if (!hasMoved) {
      converged = true;
    }
  }

  // Calculate final inertia (Sum of Squared Distances to assigned centroid in normalized feature space)
  let inertia = 0;
  customers.forEach(c => {
    const assignedCentroid = centroids.find(cent => cent.id === assignments[c.id]);
    if (assignedCentroid) {
      const d = calculateDistance(normalized[c.id], assignedCentroid.coordinates, features);
      inertia += Math.pow(d, 2);
    }
  });

  // Scale centroid coordinate averages back to human original numeric formats for summaries
  const finalClusters: ClusterInfo[] = centroids.map((cent, index) => {
    const clusterMembers = customers.filter(c => assignments[c.id] === cent.id);
    const size = clusterMembers.length;
    const percentage = Number(((size / customers.length) * 100).toFixed(1));

    // Calculate original space stats
    const featureStats: ClusterInfo['features'] = {} as any;
    allFeatures.forEach(f => {
      if (clusterMembers.length === 0) {
        featureStats[f] = { mean: 0, min: 0, max: 0 };
        return;
      }
      const values = clusterMembers.map(c => c[f]);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const sum = values.reduce((acc, v) => acc + v, 0);
      featureStats[f] = {
        mean: sum / clusterMembers.length,
        min,
        max
      };
    });

    // Calculate gender split
    const maleCount = clusterMembers.filter(c => c.gender === 'Male').length;
    const femaleCount = size - maleCount;
    featureStats.genderShare = {
      male: size > 0 ? (maleCount / size) * 100 : 0,
      female: size > 0 ? (femaleCount / size) * 100 : 0
    };

    // Calculate product preferences
    const categoryCounts: Record<string, number> = {};
    clusterMembers.forEach(c => {
      categoryCounts[c.preferredCategory] = (categoryCounts[c.preferredCategory] || 0) + 1;
    });
    let preferredCategory = "N/A";
    let maxCount = -1;
    Object.entries(categoryCounts).forEach(([cat, num]) => {
      if (num > maxCount) {
        maxCount = num;
        preferredCategory = cat;
      }
    });

    const sampleCustomers = clusterMembers.slice(0, 4);

    return {
      id: cent.id,
      name: GENERAL_ARCHETYPES[index % GENERAL_ARCHETYPES.length],
      color: CLUSTER_COLORS[index % CLUSTER_COLORS.length],
      size,
      percentage,
      preferredCategory,
      features: featureStats,
      sampleCustomers
    };
  });

  return {
    clusters: finalClusters,
    inertia,
    iterations,
    history,
    assignments
  };
}

/**
 * Calculates inertia for various k-values (usually 1-8) to construct Elbow Curve datasets
 */
export function calculateElbowCurve(
  customers: Customer[], 
  maxK: number = 8,
  features: NumericFeature[]
): ElbowDataPoint[] {
  const points: ElbowDataPoint[] = [];
  // Standardize execution for comparison (do multiple runs to find minimised inertia)
  for (let k = 1; k <= Math.min(maxK, customers.length); k++) {
    // Run kMeans 3 times and save the lowest inertia
    let bestInertia = Infinity;
    for (let run = 0; run < 3; run++) {
      const res = runKMeans(customers, k, features, 15, 'spread');
      if (res.inertia < bestInertia) {
        bestInertia = res.inertia;
      }
    }
    points.push({ k, inertia: bestInertia });
  }
  return points;
}
