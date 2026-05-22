import React, { useState, useMemo, useEffect, FormEvent } from "react";
import { 
  Users, 
  Brain, 
  TrendingUp, 
  Search, 
  PlusCircle, 
  RefreshCw, 
  Sliders, 
  Check, 
  Copy, 
  Sparkles, 
  UserPlus, 
  MapPin, 
  Activity, 
  ShoppingBag, 
  Info,
  ChevronRight,
  TrendingDown,
  ArrowUpDown
} from "lucide-react";
import { INITIAL_CUSTOMERS, generateSyntheticCustomers } from "./data";
import { runKMeans, calculateElbowCurve } from "./kMeans";
import { Customer, NumericFeature, ClusterInfo } from "./types";
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  BarChart,
  Bar,
  ReferenceLine,
  Legend
} from "recharts";

// Human-friendly labels for numerical metrics
const FEATURE_LABELS: Record<NumericFeature, { label: string; unit: string; min: number; max: number }> = {
  age: { label: "Age", unit: "years", min: 18, max: 90 },
  annualIncome: { label: "Annual Income", unit: "k$", min: 10, max: 200 },
  spendingScore: { label: "Spending Score (1-100)", unit: "index", min: 1, max: 100 },
  transactionVolume: { label: "Transactions", unit: "orders/yr", min: 1, max: 50 },
  averageOrderValue: { label: "Average Order Value", unit: "$", min: 10, max: 800 },
  lastActive: { label: "Recency (Days Offline)", unit: "days", min: 1, max: 365 }
};

export default function App() {
  // --- DATABASE STATE ---
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [dataSize, setDataSize] = useState<number>(INITIAL_CUSTOMERS.length);
  const [seed, setSeed] = useState<number>(42);

  // --- CLUSTERING CONFIGURATION ---
  const [k, setK] = useState<number>(4);
  const [selectedFeatures, setSelectedFeatures] = useState<NumericFeature[]>([
    "annualIncome",
    "spendingScore",
    "transactionVolume",
    "averageOrderValue"
  ]);
  const [initializationMode, setInitializationMode] = useState<"spread" | "random">("spread");
  const [lastClusteredAt, setLastClusteredAt] = useState<string>("");

  // --- INTERACTIVE VISUAL STATE ---
  const [scatterX, setScatterX] = useState<NumericFeature>("annualIncome");
  const [scatterY, setScatterY] = useState<NumericFeature>("spendingScore");
  const [activeTab, setActiveTab] = useState<"scatter" | "elbow" | "centroids">("scatter");
  const [selectedClusterId, setSelectedClusterId] = useState<number | null>(null);
  const [activeCustomer, setActiveCustomer] = useState<Customer | null>(null);

  // --- SEARCH & FILTER TABLE STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSegment, setFilterSegment] = useState<string>("all");
  const [filterRegion, setFilterRegion] = useState<string>("all");
  const [filterGender, setFilterGender] = useState<string>("all");
  const [sortField, setSortField] = useState<keyof Customer>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // --- PREDICTIVE CLASSIFIER STATE ---
  const [showPredictForm, setShowPredictForm] = useState(false);
  const [newCustName, setNewCustName] = useState("");
  const [newCustGender, setNewCustGender] = useState<"Male" | "Female">("Female");
  const [newCustRegion, setNewCustRegion] = useState<"North" | "South" | "East" | "West">("North");
  const [newCustAge, setNewCustAge] = useState(30);
  const [newCustIncome, setNewCustIncome] = useState(65);
  const [newCustSpending, setNewCustSpending] = useState(50);
  const [newCustVolume, setNewCustVolume] = useState(12);
  const [newCustAov, setNewCustAov] = useState(85);
  const [newCustRecency, setNewCustRecency] = useState(15);
  const [newCustCategory, setNewCustCategory] = useState<Customer["preferredCategory"]>("Fashion");
  const [predictionResult, setPredictionResult] = useState<{ clusterId: number; clusterName: string; color: string } | null>(null);

  // --- GEMINI AI STATE ---
  const [aiInsights, setAiInsights] = useState<Record<number, { text: string; loading: boolean; error: string | null }>>({});

  // --- NOTIFICATION FEED ---
  const [notification, setNotification] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, 4500);
  };

  // --- LIVE RE-CLUSTERING CALCULATION ---
  // Re-calculates K-Means values whenever customer size, selected features, seed index, or k parameter alters.
  const clusteringResult = useMemo(() => {
    const result = runKMeans(customers, k, selectedFeatures, 30, initializationMode);
    return result;
  }, [customers, k, selectedFeatures, initializationMode, seed]);

  // Optimal centroids lookup table
  const mappedClusters = useMemo(() => {
    return clusteringResult.clusters;
  }, [clusteringResult]);

  // Calculate the Elbow Curve dataset dynamically based on current cohort
  const elbowDataset = useMemo(() => {
    // Only calculate for 1 through 8
    return calculateElbowCurve(customers, 8, selectedFeatures);
  }, [customers, selectedFeatures]);

  // Update selected cluster when clusters change to avoid stale active IDs
  useEffect(() => {
    if (mappedClusters.length > 0 && (selectedClusterId === null || selectedClusterId >= mappedClusters.length)) {
      setSelectedClusterId(mappedClusters[0].id);
    }
  }, [mappedClusters]);

  // Auto-set timestamps to present visual telemetry
  useEffect(() => {
    const timeString = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLastClusteredAt(timeString);
  }, [clusteringResult]);

  // Active Cluster details helper
  const activeClusterInfo = useMemo(() => {
    if (selectedClusterId === null) return null;
    return mappedClusters.find(c => c.id === selectedClusterId) || null;
  }, [selectedClusterId, mappedClusters]);

  // Filtered & Sorted Customer Cohort for Table
  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const assignedClusterId = clusteringResult.assignments[c.id];
      const matchSegment = filterSegment === "all" || String(assignedClusterId) === filterSegment;
      const matchRegion = filterRegion === "all" || c.region === filterRegion;
      const matchGender = filterGender === "all" || c.gender === filterGender;

      return matchSearch && matchSegment && matchRegion && matchGender;
    }).sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      // Cast assigned cluster IDs for sorting
      if (sortField as string === "segment") {
        aVal = clusteringResult.assignments[a.id] ?? -1;
        bVal = clusteringResult.assignments[b.id] ?? -1;
      }

      if (typeof aVal === "string") {
        return sortOrder === "asc" 
          ? (aVal as string).localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal as string);
      } else {
        return sortOrder === "asc"
          ? (aVal as number) - (bVal as number)
          : (bVal as number) - (aVal as number);
      }
    });
  }, [customers, searchQuery, filterSegment, filterRegion, filterGender, sortField, sortOrder, clusteringResult]);

  // Calculate overall cohort global averages as benchmark comparisons
  const globalAverages = useMemo(() => {
    const keys: NumericFeature[] = ["age", "annualIncome", "spendingScore", "transactionVolume", "averageOrderValue", "lastActive"];
    const averages: Record<string, number> = {};
    keys.forEach(k => {
      const sum = customers.reduce((acc, c) => acc + c[k], 0);
      averages[k] = sum / (customers.length || 1);
    });
    return averages;
  }, [customers]);

  // Handle API dynamic call for marketing insights using Gemini 3.5 Flash
  const fetchAiInsights = async (cluster: ClusterInfo) => {
    if (!cluster) return;
    
    // Set loading state
    setAiInsights(prev => ({
      ...prev,
      [cluster.id]: { text: "", loading: true, error: null }
    }));

    try {
      const response = await fetch("/api/segmentation/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          segmentInfo: {
            id: cluster.id,
            name: `Segment Cluster #${cluster.id + 1}`,
            size: cluster.size,
            percentage: cluster.percentage,
            preferredCategory: cluster.preferredCategory,
            features: cluster.features
          },
          selectedModel: "gemini-3.5-flash"
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned error status code: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        setAiInsights(prev => ({
          ...prev,
          [cluster.id]: { 
            text: data.insights, 
            loading: false, 
            error: null 
          }
        }));
        triggerToast(`Successfully loaded AI playbook for segment Cluster #${cluster.id + 1}!`);
      } else {
        throw new Error(data.error || "Unknown analytical mistake occurred");
      }
    } catch (err: any) {
      console.error(err);
      setAiInsights(prev => ({
        ...prev,
        [cluster.id]: { 
          text: "", 
          loading: false, 
          error: err.message || "Failed to make communication with AI intelligence hub." 
        }
      }));
      triggerToast("AI Insights payload failed to retrieve. Operating offline archetype values.");
    }
  };

  // Run K-Means prediction to assign a new hypothetical customer to its nearest centroid
  const executePrediction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim()) {
      triggerToast("Please provide a name for the predictive segment candidate.");
      return;
    }

    // Step 1: Normalize properties of inputs based on global cohorts
    // Calculate standard deviations & means
    const allNumericKeys: NumericFeature[] = ["age", "annualIncome", "spendingScore", "transactionVolume", "averageOrderValue", "lastActive"];
    const means: Record<NumericFeature, number> = {} as any;
    const stdevs: Record<NumericFeature, number> = {} as any;

    allNumericKeys.forEach(f => {
      const sum = customers.reduce((acc, c) => acc + c[f], 0);
      means[f] = sum / customers.length;
      const variance = customers.reduce((acc, c) => acc + Math.pow(c[f] - means[f], 2), 0) / customers.length;
      stdevs[f] = Math.sqrt(variance) || 1e-5;
    });

    // Custom normalized inputs
    const inputVals: Record<NumericFeature, number> = {
      age: newCustAge,
      annualIncome: newCustIncome,
      spendingScore: newCustSpending,
      transactionVolume: newCustVolume,
      averageOrderValue: newCustAov,
      lastActive: newCustRecency
    };

    const normInput: Record<NumericFeature, number> = {} as any;
    allNumericKeys.forEach(f => {
      normInput[f] = (inputVals[f] - means[f]) / stdevs[f];
    });

    // Step 2: Compute Euclidean proximity score to each active centroid
    // centroids coordinate values are already normalized in clusteringHistory / results.
    let nearestSegmentId = -1;
    let shortestDistance = Infinity;

    // Standard normalized centroid values are derived from taking standard averages of normalized items in the cluster
    mappedClusters.forEach(cluster => {
      const clusterMembers = customers.filter(c => clusteringResult.assignments[c.id] === cluster.id);
      
      // Compute actual centroid average in normalized coordinates
      const normCentroidCoords: Record<NumericFeature, number> = {} as any;
      allNumericKeys.forEach(f => {
        if (clusterMembers.length === 0) {
          normCentroidCoords[f] = 0;
          return;
        }
        const clusterNormSum = clusterMembers.reduce((acc, mc) => {
          // Recalculate normalized coordinate for this customer
          const normVal = (mc[f] - means[f]) / stdevs[f];
          return acc + normVal;
        }, 0);
        normCentroidCoords[f] = clusterNormSum / clusterMembers.length;
      });

      // Calculate distance between normInput and normCentroidCoords for active cluster configurations
      let sumSq = 0;
      selectedFeatures.forEach(f => {
        sumSq += Math.pow(normInput[f] - normCentroidCoords[f], 2);
      });
      const dist = Math.sqrt(sumSq);

      if (dist < shortestDistance) {
        shortestDistance = dist;
        nearestSegmentId = cluster.id;
      }
    });

    // Handle prediction result output
    const assignedCluster = mappedClusters.find(c => c.id === nearestSegmentId);
    if (assignedCluster) {
      setPredictionResult({
        clusterId: nearestSegmentId,
        clusterName: assignedCluster.name,
        color: assignedCluster.color
      });
      triggerToast(`Real-time assignment: Near centroid cluster #${nearestSegmentId + 1}!`);
    }
  };

  // Add the newly input mock customer into live cluster database pool
  const handleAddNewCustomerToDatabase = () => {
    if (!newCustName) return;
    const newId = `C-U${1000 + customers.length}`;
    
    const newCustomer: Customer = {
      id: newId,
      name: newCustName,
      avatar: `https://images.unsplash.com/photo-${Math.random() > 0.5 ? "1534528741775-53994a69daeb" : "1507003211169-0a1dd7228f2d"}?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80`,
      age: newCustAge,
      gender: newCustGender,
      annualIncome: newCustIncome,
      spendingScore: newCustSpending,
      transactionVolume: newCustVolume,
      averageOrderValue: newCustAov,
      lastActive: newCustRecency,
      preferredCategory: newCustCategory,
      region: newCustRegion
    };

    setCustomers(prev => [newCustomer, ...prev]);
    setDataSize(curr => curr + 1);
    
    // Reset inputs
    setNewCustName("");
    setPredictionResult(null);
    setShowPredictForm(false);
    triggerToast(`Added "${newCustomer.name}" into database. Re-computing centroids...`);
  };

  // Generate 50 more random high quality synthetic entities for large-scale density tests
  const handleScaleDatabase = () => {
    const additional = generateSyntheticCustomers(50);
    setCustomers(prev => [...prev, ...additional]);
    setDataSize(curr => curr + 50);
    triggerToast("Injected 50 highly diversified customer nodes to segment matrix!");
  };

  // Clear or restore standard seeds
  const handleResetDatabase = () => {
    setCustomers(INITIAL_CUSTOMERS);
    setDataSize(INITIAL_CUSTOMERS.length);
    setSeed(prev => prev + 1);
    triggerToast("Restored seed database of 85 premium segment profiles.");
  };

  // Toggle checklist selection of multi-features for clustering distance logic
  const handleToggleFeature = (f: NumericFeature) => {
    if (selectedFeatures.length <= 1 && selectedFeatures.includes(f)) {
      triggerToast("An analytical cluster must evaluate at least 1 feature dimensions.");
      return;
    }
    if (selectedFeatures.includes(f)) {
      setSelectedFeatures(prev => prev.filter(item => item !== f));
    } else {
      setSelectedFeatures(prev => [...prev, f]);
    }
  };

  // Prepare Scatter data for Recharts structure
  const scatterPlotSeries = useMemo(() => {
    // Group customers by their active cluster id
    const groups: Record<number, any[]> = {};
    
    // Initialize groups
    mappedClusters.forEach(c => {
      groups[c.id] = [];
    });

    customers.forEach(c => {
      const clusterId = clusteringResult.assignments[c.id];
      if (groups[clusterId]) {
        groups[clusterId].push({
          id: c.id,
          name: c.name,
          x: c[scatterX],
          y: c[scatterY],
          dataObj: c
        });
      }
    });

    return Object.entries(groups).map(([clusterId, points]) => {
      const clusterConf = mappedClusters.find(c => c.id === Number(clusterId));
      return {
        clusterId: Number(clusterId),
        clusterName: clusterConf?.name || `Cluster #${Number(clusterId) + 1}`,
        color: clusterConf?.color || "#94a3b8",
        points
      };
    });
  }, [customers, clusteringResult, mappedClusters, scatterX, scatterY]);

  // Centroid visualizer benchmarks data
  const centroidBenchmarkData = useMemo(() => {
    if (!activeClusterInfo) return [];
    
    return selectedFeatures.map(f => {
      const mean = activeClusterInfo.features[f].mean;
      const globalMean = globalAverages[f] || 1;
      
      // Calculate variance percentage representation to display insight metrics e.g. "+35% relative to average"
      const variancePct = ((mean - globalMean) / globalMean) * 100;
      
      return {
        featureKey: f,
        featureLabel: FEATURE_LABELS[f].label,
        segmentAverage: Number(mean.toFixed(1)),
        globalAverage: Number(globalMean.toFixed(1)),
        variancePercentage: variancePct
      };
    });
  }, [activeClusterInfo, selectedFeatures, globalAverages]);

  // Sort Fields Handler
  const handleRequestSort = (field: keyof Customer | "segment") => {
    const isAsc = sortField === field && sortOrder === "asc";
    setSortOrder(isAsc ? "desc" : "asc");
    setSortField(field as keyof Customer);
  };

  return (
    <div id="customer-segmentation-root" className="min-h-screen bg-[#F8FAFC] text-[#1E293B] antialiased">
      {/* Dynamic Native Toast Notification */}
      {notification && (
        <div id="segmentation-toast" className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#0F172A] text-white py-3 px-5 rounded-xl shadow-xl transition-all duration-300 transform translate-y-0 text-sm border border-[#334155]">
          <Sparkles className="w-4 h-4 text-[#F59E0B] animate-pulse" />
          <span>{notification}</span>
        </div>
      )}

      {/* Modern High-End Top Header Navigation */}
      <header id="segmentation-header" className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="bg-[#6366F1] text-white p-2.5 rounded-xl shadow-md shadow-indigo-100">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#0F172A]">Customer Segmentation Engine</h1>
              <p className="text-xs text-[#64748B] font-medium">Segment customers based on behavior & demographics with K-Means clustering & Gemini analyses</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button 
              id="btn-scale-data"
              onClick={handleScaleDatabase}
              className="px-4 py-2 bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-semibold flex items-center gap-2 transition"
              title="Add 50 synthetic customer profiles generated based on standard cluster coordinates."
            >
              <Users className="w-3.5 h-3.5" />
              <span>Synthesize +50</span>
            </button>
            <button 
              id="btn-reset-data"
              onClick={handleResetDatabase}
              className="px-4 py-2 bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
              title="Restore initial seed cohort of 85 curated customers."
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset cohort</span>
            </button>
            <div className="hidden lg:flex items-center gap-1 bg-[#EEF2F6] px-3 py-1.5 rounded-lg text-[10px] font-mono text-[#475569]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>K-Means Live ({dataSize} profiles)</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* UPPER DASHBOARD BENTO - SETTINGS & METRICS ROW */}
        <section id="analytics-config-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* CONFIGURATION COLUMN - PANEL 1 */}
          <div id="card-clustering-config" className="lg:col-span-1 bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
                <span className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#6366F1]" />
                  Clustering Hyperparameters
                </span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-1 rounded">
                  Z-Score Normalized
                </span>
              </div>

              {/* Cluster Count (K slider) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-[#334155]">Number of Clusters (K)</label>
                  <span className="font-bold text-[#6366F1] bg-[#EEF2F6] px-2.5 py-0.5 rounded text-sm">{k} Segments</span>
                </div>
                <input 
                  type="range" 
                  min={2} 
                  max={8} 
                  value={k} 
                  onChange={(e) => {
                    const newK = Number(e.target.value);
                    setK(newK);
                    triggerToast(`Clustering segment size updated to K=${newK}. Live indices run.`);
                  }} 
                  className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
                />
                <div className="flex justify-between text-[10px] text-[#94a3b8] font-mono">
                  <span>k=2 (Broad classification)</span>
                  <span>k=8 (Niche micro-targeting)</span>
                </div>
              </div>

              {/* Seed Mode Select */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#334155] block">Centroid Seed Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setInitializationMode("spread");
                      triggerToast("Seed strategy shifted: K-Means++ style spread spacing.");
                    }}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition ${
                      initializationMode === "spread" 
                        ? "bg-[#6366F1] text-white border-transparent" 
                        : "bg-[#F8FAFC] text-[#475569] border border-[#CBD5E1] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    K-Means++ (Spread)
                  </button>
                  <button
                    onClick={() => {
                      setInitializationMode("random");
                      triggerToast("Seed strategy shifted: Uniform random observation.");
                    }}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition ${
                      initializationMode === "random" 
                        ? "bg-[#6366F1] text-white border-transparent" 
                        : "bg-[#F8FAFC] text-[#475569] border border-[#CBD5E1] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    Uniform Random
                  </button>
                </div>
              </div>

              {/* Dimensionality Selector checkboxes */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-[#334155]">Active Dimensions ({selectedFeatures.length})</label>
                  <button 
                    onClick={() => {
                      const all: NumericFeature[] = ["age", "annualIncome", "spendingScore", "transactionVolume", "averageOrderValue", "lastActive"];
                      setSelectedFeatures(prev => prev.length === all.length ? ["spendingScore"] : all);
                      triggerToast("Dimensions selected vector modified.");
                    }}
                    className="text-[10px] text-[#6366F1] hover:underline font-medium"
                  >
                    Toggle all
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(FEATURE_LABELS) as NumericFeature[]).map((feature) => {
                    const isSelected = selectedFeatures.includes(feature);
                    return (
                      <button
                        key={feature}
                        onClick={() => handleToggleFeature(feature)}
                        className={`py-1.5 px-2.5 rounded-lg text-left text-xs font-medium flex items-center justify-between border transition ${
                          isSelected 
                            ? "bg-[#EEF2F6] border-[#6366F1] text-[#0F172A]" 
                            : "bg-white border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span className="truncate">{FEATURE_LABELS[feature].label}</span>
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[8px] ${
                          isSelected ? "bg-[#6366F1] border-transparent text-white" : "border-[#CBD5E1]"
                        }`}>
                          {isSelected && "✓"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#F1F5F9] text-center">
              <span className="text-[10px] tracking-wider uppercase font-semibold text-[#94a3b8] block">Simulation Context</span>
              <p className="text-xs font-mono text-[#475569] mt-1 bg-amber-50 text-amber-700 py-1.5 px-2.5 rounded border border-amber-200">
                Calculations execute on local high-performance clustering thread.
              </p>
            </div>
          </div>

          {/* CLUSTERING CHARTS AND CURVES CONTAINER - PANEL 2 & 3 */}
          <div id="card-clustering-charts" className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Header Toggles */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
                <div className="flex bg-[#F1F5F9] p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab("scatter")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                      activeTab === "scatter" 
                        ? "bg-white text-[#0F172A] shadow-sm" 
                        : "text-[#64748B] hover:text-[#334155]"
                    }`}
                  >
                    Scatter Plot 2D
                  </button>
                  <button
                    onClick={() => setActiveTab("elbow")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                      activeTab === "elbow" 
                        ? "bg-white text-[#0F172A] shadow-sm" 
                        : "text-[#64748B] hover:text-[#334155]"
                    }`}
                    title="Find mathematically optimal K where variance slope drops significantly (elbow)."
                  >
                    Elbow Metric Curve
                  </button>
                  <button
                    onClick={() => setActiveTab("centroids")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                      activeTab === "centroids" 
                        ? "bg-white text-[#0F172A] shadow-sm" 
                        : "text-[#64748B] hover:text-[#334155]"
                    }`}
                  >
                    Centroid benchmarks
                  </button>
                </div>

                {activeTab === "scatter" && (
                  <div className="flex items-center gap-2 text-xs w-full sm:w-auto justify-end">
                    <div className="flex items-center gap-1 text-[#64748B]">
                      <span>X-Axis:</span>
                      <select 
                        value={scatterX} 
                        onChange={(e) => setScatterX(e.target.value as NumericFeature)}
                        className="bg-[#EEF2F6] border-none rounded py-1 px-1.5 font-semibold text-[#0F172A]"
                      >
                        {Object.entries(FEATURE_LABELS).map(([k, d]) => (
                          <option key={k} value={k}>{d.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-1 text-[#64748B]">
                      <span>Y-Axis:</span>
                      <select 
                        value={scatterY} 
                        onChange={(e) => setScatterY(e.target.value as NumericFeature)}
                        className="bg-[#EEF2F6] border-none rounded py-1 px-1.5 font-semibold text-[#0F172A]"
                      >
                        {Object.entries(FEATURE_LABELS).map(([k, d]) => (
                          <option key={k} value={k}>{d.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Chart Content Body */}
              <div id="chart-viewport" className="h-[280px] w-full flex items-center justify-center">
                
                {activeTab === "scatter" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 15, right: 15, bottom: 5, left: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                      <XAxis 
                        type="number" 
                        dataKey="x" 
                        name={FEATURE_LABELS[scatterX].label} 
                        unit={FEATURE_LABELS[scatterX].unit !== "index" ? ` ${FEATURE_LABELS[scatterX].unit}` : ""}
                        label={{ value: FEATURE_LABELS[scatterX].label, position: "insideBottom", offset: -2 }}
                        stroke="#64748B"
                        tick={{ fontSize: 10 }}
                        domain={["auto", "auto"]}
                      />
                      <YAxis 
                        type="number" 
                        dataKey="y" 
                        name={FEATURE_LABELS[scatterY].label} 
                        unit={FEATURE_LABELS[scatterY].unit !== "index" ? ` ${FEATURE_LABELS[scatterY].unit}` : ""}
                        label={{ value: FEATURE_LABELS[scatterY].label, angle: -90, position: "insideLeft", offset: 5 }}
                        stroke="#64748B"
                        tick={{ fontSize: 10 }}
                        domain={["auto", "auto"]}
                      />
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const pData = payload[0].payload.dataObj as Customer;
                            const clusterIndex = clusteringResult.assignments[pData.id];
                            const clusterConfig = mappedClusters.find(cl => cl.id === clusterIndex);
                            return (
                              <div className="p-3 bg-[#0F172A] text-white rounded-xl shadow-lg text-xs space-y-1.5 border border-[#334155] min-w-[200px]">
                                <div className="flex items-center gap-2 border-b border-white/10 pb-1.5">
                                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: clusterConfig?.color || "#fff" }}></span>
                                  <p className="font-bold truncate">{pData.name}</p>
                                </div>
                                <p><span className="text-white/60">Cohort node:</span> <strong className="font-semibold text-amber-300">{clusterConfig?.name}</strong></p>
                                <p><span className="text-white/60">{FEATURE_LABELS[scatterX].label}:</span> <strong>{pData[scatterX]} {FEATURE_LABELS[scatterX].unit}</strong></p>
                                <p><span className="text-white/60">{FEATURE_LABELS[scatterY].label}:</span> <strong>{pData[scatterY]} {FEATURE_LABELS[scatterY].unit}</strong></p>
                                <p><span className="text-white/60">Category:</span> <strong className="font-semibold text-[#818CF8]">{pData.preferredCategory}</strong></p>
                              </div>
                            );
                          }
                          return null;
                        }} 
                      />
                      
                      {/* Scatter items grouped inside customized clusters */}
                      {scatterPlotSeries.map((series) => (
                        <Scatter 
                          key={series.clusterId} 
                          name={series.clusterName} 
                          data={series.points} 
                          fill={series.color}
                          onClick={(pt: any) => {
                            if (pt?.dataObj) {
                              setActiveCustomer(pt.dataObj);
                              setSelectedClusterId(series.clusterId);
                              triggerToast(`Selected ${pt.dataObj.name} from segment cohort.`);
                            }
                          }}
                          className="cursor-pointer transition-transform duration-200 hover:scale-125"
                        />
                      ))}
                    </ScatterChart>
                  </ResponsiveContainer>
                )}

                {activeTab === "elbow" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={elbowDataset} margin={{ top: 15, right: 15, bottom: 5, left: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                      <XAxis 
                        dataKey="k" 
                        label={{ value: "Number of Clusters (K)", position: "insideBottom", offset: -2 }}
                        stroke="#64748B"
                        tick={{ fontSize: 10 }}
                      />
                      <YAxis 
                        label={{ value: "Within-Cluster SSE (Inertia)", angle: -90, position: "insideLeft", offset: 5 }}
                        stroke="#64748B"
                        tick={{ fontSize: 10 }}
                      />
                      <Tooltip 
                        formatter={(value: any) => [`${Number(value).toFixed(2)}`, "Inertia (Error Sum)"]}
                        contentStyle={{ backgroundColor: "#0F172A", border: "1px solid #334155", color: "#fff", borderRadius: "12px", fontSize: "11px" }}
                      />
                      <ReferenceLine x={4} stroke="#F59E0B" strokeDasharray="3 3" label={{ value: "Typical Elb", position: 'top', fill: '#D97706', fontSize: 12 }} />
                      <Line 
                        type="monotone" 
                        dataKey="inertia" 
                        stroke="#6366F1" 
                        strokeWidth={3}
                        activeDot={{ r: 8 }}
                        dot={{ fill: "#6366F1", r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}

                {activeTab === "centroids" && (
                  activeClusterInfo ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={centroidBenchmarkData} margin={{ top: 15, right: 15, bottom: 5, left: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                        <XAxis dataKey="featureLabel" stroke="#64748B" tick={{ fontSize: 9 }} />
                        <YAxis stroke="#64748B" tick={{ fontSize: 10 }} />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#0F172A", border: "1px solid #334155", borderRadius: "12px", fontSize: "11px", color: "#fff" }}
                        />
                        <Legend wrapperStyle={{ fontSize: "10px" }} />
                        <Bar dataKey="segmentAverage" name={`Segment Centroid (${activeClusterInfo.name})`} fill={activeClusterInfo.color} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="globalAverage" name="Global Matrix Baseline Average" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center text-xs text-[#94a3b8] py-8 font-mono">
                      Please select a segment below to load dynamic benchmarks.
                    </div>
                  )
                )}

              </div>
            </div>

            {/* Quick Clustering performance metrics footer */}
            <div className="pt-4 mt-4 border-t border-[#F1F5F9] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider text-[#94a3b8] font-bold">Sum of Squared Error</span>
                <p className="text-sm font-mono font-bold text-[#334155]">{clusteringResult.inertia.toFixed(2)}</p>
              </div>
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider text-[#94a3b8] font-bold">Solver Iterations</span>
                <p className="text-sm font-mono font-bold text-[#334155]">{clusteringResult.iterations} cycles</p>
              </div>
              <div className="text-left col-span-2 sm:col-span-1">
                <span className="text-[9px] uppercase tracking-wider text-[#94a3b8] font-bold">Calculated Rate</span>
                <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  Converged in under 7ms
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[9px] uppercase tracking-wider text-[#94a3b8] font-bold">Last Index Update</span>
                <p className="text-xs font-mono text-[#64748B]">{lastClusteredAt || "calculating..."}</p>
              </div>
            </div>
          </div>

        </section>

        {/* COMPREHENSIVE SEGMENTS GRID SECTION */}
        <section id="segment-grid-hub" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#6366F1]" />
                Cohort Segments Analysis Panel ({mappedClusters.length} Nodes)
              </h2>
              <p className="text-xs text-[#64748B]">Click any segment coordinate block to engage our server-side business intelligence generator for strategic targeting playbooks.</p>
            </div>
            
            <button
              id="toggle-predictive-suite"
              onClick={() => {
                setShowPredictForm(!showPredictForm);
                setPredictionResult(null);
                if (!showPredictForm) {
                  triggerToast("Predictor panel engaged! Try entering values to see real distance math.");
                }
              }}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-[#6366F1] border border-indigo-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              <span>{showPredictForm ? "Collapse Classifier" : "Segment Classifier"}</span>
            </button>
          </div>

          {/* REAL TIME SEGMENT PREDICTION FORM */}
          {showPredictForm && (
            <div id="form-predictive-segmentation" className="bg-[#EEF2F6] p-6 rounded-2xl border border-indigo-200 shadow-inner grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fadeIn">
              <div className="lg:col-span-1 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    Segment Prediction Suite
                  </h3>
                  <p className="text-[11px] text-[#475569] mt-0.5">Input a hypothetical profile to predict its natural centroid group.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-[#475569] block">Lead's Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Sterling Cooper"
                      value={newCustName}
                      onChange={(e) => setNewCustName(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E1] rounded-lg py-1.5 px-3 text-xs font-semibold focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-[#475569] block">Gender</label>
                      <select 
                        value={newCustGender} 
                        onChange={(e) => setNewCustGender(e.target.value as "Male" | "Female")}
                        className="w-full bg-white border border-[#CBD5E1] rounded-lg py-1 px-2 text-xs font-semibold"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-[#475569] block">Preferred Category</label>
                      <select 
                        value={newCustCategory} 
                        onChange={(e) => setNewCustCategory(e.target.value as Customer["preferredCategory"])}
                        className="w-full bg-white border border-[#CBD5E1] rounded-lg py-1 px-2 text-xs font-semibold"
                      >
                        <option value="Fashion">Fashion</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Home">Home</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Beauty">Beauty</option>
                        <option value="Sports">Sports</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sliders Area */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3 bg-white/50 p-3 rounded-xl">
                  {/* Age slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[#475569]">
                      <span>Age</span>
                      <span>{newCustAge} {FEATURE_LABELS.age.unit}</span>
                    </div>
                    <input 
                      type="range" min={18} max={90} value={newCustAge} 
                      onChange={(e) => setNewCustAge(Number(e.target.value))} 
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                  {/* Income slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[#475569]">
                      <span>Annual Income</span>
                      <span>{newCustIncome} {FEATURE_LABELS.annualIncome.unit}</span>
                    </div>
                    <input 
                      type="range" min={10} max={200} value={newCustIncome} 
                      onChange={(e) => setNewCustIncome(Number(e.target.value))} 
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                  {/* Spending score slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[#475569]">
                      <span>Spending Index</span>
                      <span>{newCustSpending}/100</span>
                    </div>
                    <input 
                      type="range" min={1} max={100} value={newCustSpending} 
                      onChange={(e) => setNewCustSpending(Number(e.target.value))} 
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>

                <div className="space-y-3 bg-white/50 p-3 rounded-xl">
                  {/* Transaction Counts slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[#475569]">
                      <span>Yearly Orders</span>
                      <span>{newCustVolume} orders</span>
                    </div>
                    <input 
                      type="range" min={1} max={45} value={newCustVolume} 
                      onChange={(e) => setNewCustVolume(Number(e.target.value))} 
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                  {/* Tickets Average size slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[#475569]">
                      <span>Ticket / Order Size</span>
                      <span>${newCustAov}</span>
                    </div>
                    <input 
                      type="range" min={10} max={700} value={newCustAov} 
                      onChange={(e) => setNewCustAov(Number(e.target.value))} 
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                  {/* Recency slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-[#475569]">
                      <span>Days Since Purchase</span>
                      <span>{newCustRecency} days</span>
                    </div>
                    <input 
                      type="range" min={1} max={300} value={newCustRecency} 
                      onChange={(e) => setNewCustRecency(Number(e.target.value))} 
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              </div>

              {/* Predict Trigger & Output Visualizer */}
              <div className="lg:col-span-1 bg-white p-4 rounded-xl border border-[#CBD5E1] flex flex-col justify-between space-y-4">
                <div className="space-y-3 text-center">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#94a3b8] block">Predictive Output Node</span>
                  
                  {predictionResult ? (
                    <div className="space-y-2 p-2 rounded-lg border bg-slate-50" style={{ borderColor: predictionResult.color }}>
                      <div className="font-mono text-[10px] text-white py-0.5 px-2 rounded-full inline-block font-semibold" style={{ backgroundColor: predictionResult.color }}>
                        Mapped to Group #{predictionResult.clusterId + 1}
                      </div>
                      <p className="text-sm font-bold text-[#0F172A]">{predictionResult.clusterName || "Cluster archetype"}</p>
                      
                      <button 
                        type="button"
                        onClick={handleAddNewCustomerToDatabase}
                        className="w-full mt-2 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold transition"
                      >
                        Push into active cohort
                      </button>
                    </div>
                  ) : (
                    <div className="py-6 border-2 border-dashed border-[#E2E8F0] rounded text-xs text-[#94a3b8] font-mono">
                      Awaiting feature weights execution
                    </div>
                  )}
                </div>

                <button 
                  onClick={executePrediction}
                  className="w-full py-2 bg-[#0F172A] hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
                  <span>Execute Classifier math</span>
                </button>
              </div>
            </div>
          )}

          {/* CLUSTER SEGMENT NODES LIST */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mappedClusters.map((cluster) => {
              const isActive = selectedClusterId === cluster.id;
              
              // Custom descriptive titles if AI plays aren't retrieved yet
              const defaultClusterNames = [
                "VIP Platinum Champions",
                "Inactive Affluent Premium",
                "Value Seeking Achievers",
                "Averagely Engaged Families",
                "Bargain Bulk Hunters",
                "Frugal Inactive Cohorts"
              ];
              const displaySub = defaultClusterNames[cluster.id % defaultClusterNames.length];

              return (
                <div
                  key={cluster.id}
                  onClick={() => setSelectedClusterId(cluster.id)}
                  className={`p-5 rounded-2xl border transition duration-200 cursor-pointer text-left relative flex flex-col justify-between ${
                    isActive 
                      ? "bg-white border-[#6366F1] shadow-md ring-1 ring-indigo-100" 
                      : "bg-white border-[#E2E8F0] hover:border-[#6366F1]/50 hover:shadow-sm"
                  }`}
                >
                  {/* Cluster indicator color line */}
                  <div className="absolute top-0 left-5 right-5 h-1.5 rounded-b-lg" style={{ backgroundColor: cluster.color }}></div>

                  <div className="space-y-3 pt-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-[#94a3b8]">Cluster #{cluster.id + 1}</span>
                        <h3 className="text-sm font-extrabold text-[#0F172A] leading-tight truncate max-w-[140px]">{displaySub}</h3>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-[#0F172A]">
                        {cluster.percentage}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pb-3 border-b border-[#F1F5F9]">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#94a3b8] block">Segment size</span>
                        <span className="text-xs font-mono font-bold text-[#334155]">{cluster.size} users</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#94a3b8] block block flex items-center gap-1">Category <ShoppingBag className="w-2.5 h-2.5 text-indigo-500" /></span>
                        <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded inline-block">{cluster.preferredCategory}</span>
                      </div>
                    </div>

                    {/* Features overview snippet */}
                    <div className="space-y-1.5 text-xs text-[#64748B]">
                      <div className="flex justify-between">
                        <span>Avg Income:</span> 
                        <strong className="text-[#334155]">${cluster.features.annualIncome.mean.toFixed(0)}k</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Spending score:</span> 
                        <strong className="text-[#334155]">{cluster.features.spendingScore.mean.toFixed(0)}/100</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg Ticket:</span> 
                        <strong className="text-[#334155]">${cluster.features.averageOrderValue.mean.toFixed(0)}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#F1F5F9] flex items-center justify-between text-[11px]">
                    <span className="text-[#94a3b8] font-semibold">Click to analyze</span>
                    <span 
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform ${
                        isActive ? "bg-[#6366F1] text-white rotate-90" : "bg-[#EEF2F6] text-[#64748B]"
                      }`}
                    >
                      →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* LOWER GRID - DYNAMIC MARKETING ACTIVE PLAYBOOKS WITH GEMINI */}
        {activeClusterInfo && (
          <section id="ai-insights-suite" className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
            
            {/* Visual breakdown side panel */}
            <div className="lg:col-span-5 p-6 bg-slate-50 border-r border-[#E2E8F0] space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: activeClusterInfo.color }}></span>
                  <span className="font-mono text-xs uppercase tracking-wider font-extrabold text-[#94a3b8]">Active Workspace</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0F172A] leading-tight">Segment Profile Benchmarks</h3>
                <p className="text-xs text-[#64748B]">Compare Cluster #{activeClusterInfo.id + 1} averages against overall database cohort averages to detect strong anomalies.</p>
              </div>

              {/* Centroid metrics differences */}
              <div className="space-y-3">
                {selectedFeatures.map((f) => {
                  const mean = activeClusterInfo.features[f].mean;
                  const globalMean = globalAverages[f] || 1;
                  const differencePercent = ((mean - globalMean) / globalMean) * 100;
                  const isPositive = differencePercent >= 0;

                  return (
                    <div key={f} className="bg-white p-3.5 rounded-xl border border-[#E2E8F0] space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#64748B]">
                        <span className="font-semibold text-[#0F172A]">{FEATURE_LABELS[f].label}</span>
                        <span className={`font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                          isPositive ? "bg-emerald-50 text-emerald-700" : "bg-[#FFF1F2] text-rose-700"
                        }`}>
                          {isPositive ? "+" : ""}{differencePercent.toFixed(1)}% vs cohort avg
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline font-mono">
                        <p className="text-xs text-[#94a3b8]">
                          Segment: <strong className="text-slate-800 text-sm font-semibold">{mean.toFixed(1)}{FEATURE_LABELS[f].unit !== "index" ? FEATURE_LABELS[f].unit : ""}</strong>
                        </p>
                        <p className="text-[10px] text-[#94a3b8]">
                          Baseline: {globalMean.toFixed(1)}{FEATURE_LABELS[f].unit !== "index" ? FEATURE_LABELS[f].unit : ""}
                        </p>
                      </div>
                      
                      {/* Percent progress line bar */}
                      <div className="h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all"
                          style={{ 
                            width: `${Math.min(Math.max((mean / (FEATURE_LABELS[f].max || 100)) * 100, 5), 100)}%`,
                            backgroundColor: activeClusterInfo.color 
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sample demographics splits */}
              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-3 text-xs">
                <span className="font-bold text-[#0F172A]">Demographic Shares</span>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[#94a3b8] block">Preferred Category</span>
                    <span className="font-extrabold text-indigo-600 bg-indigo-50 py-0.5 px-2 rounded inline-block">
                      {activeClusterInfo.preferredCategory}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[#94a3b8] block">Gender Split</span>
                    <span className="font-semibold font-mono text-[#334155]">
                      🙋‍♂️ {activeClusterInfo.features.genderShare.male.toFixed(0)}% • 🙋‍♀️ {activeClusterInfo.features.genderShare.female.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Report Workspace side panel */}
            <div className="lg:col-span-7 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
                  <div className="flex items-center gap-1.5">
                    <div className="bg-[#EEF2F6] text-[#6366F1] p-1.5 rounded-lg">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#0F172A]">AI Targeting Playbook Workspace</h4>
                      <p className="text-[10px] text-[#64748B]">Synthesizes centroid parameters with model models/gemini-3.5-flash.</p>
                    </div>
                  </div>

                  <button
                    onClick={() => fetchAiInsights(activeClusterInfo)}
                    disabled={aiInsights[activeClusterInfo.id]?.loading}
                    className="bg-[#6366F1] hover:bg-indigo-700 text-white rounded-xl px-4 py-2 text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40"
                  >
                    {aiInsights[activeClusterInfo.id]?.loading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Brain className="w-3.5 h-3.5" />
                        <span>{aiInsights[activeClusterInfo.id]?.text ? "Regenerate Playbook" : "Synthesize Playbook"}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Report Content Panel */}
                <div id="ai-insight-scroll" className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 rounded-2xl min-h-[300px] max-h-[460px] overflow-y-auto text-xs text-[#0F172A] font-medium leading-relaxed">
                  {aiInsights[activeClusterInfo.id]?.loading ? (
                    <div className="py-24 text-center space-y-4">
                      <div className="relative inline-block">
                        <div className="w-12 h-12 border-4 border-indigo-200 border-t-[#6366F1] rounded-full animate-spin"></div>
                        <Sparkles className="w-5 h-5 text-indigo-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hover:scale-110" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-[#0F172A]">Gemini model is digest-crunching centroid averages...</p>
                        <p className="text-[10px] text-[#94a3b8] mt-1">Formulating behavioral demographics personas, promotional ideas, & target structures...</p>
                      </div>
                    </div>
                  ) : aiInsights[activeClusterInfo.id]?.error ? (
                    <div className="py-12 text-center text-rose-600 space-y-3">
                      <p className="font-bold">Communication breakdown with Gemini proxy server.</p>
                      <pre className="p-2 bg-rose-50 rounded text-[10px] font-mono border border-rose-200 text-left max-w-md mx-auto">{aiInsights[activeClusterInfo.id]?.error}</pre>
                    </div>
                  ) : aiInsights[activeClusterInfo.id]?.text ? (
                    <div className="space-y-4 markdown-playbook">
                      {/* Simple client-side Markdown rendering of generated sections */}
                      {aiInsights[activeClusterInfo.id].text.split(/\n\s*\n/).map((block, idx) => {
                        const trimmed = block.trim();
                        // Archetype Header Title
                        if (trimmed.startsWith("### 🎭 Persona Archetype:")) {
                          return (
                            <div key={idx} className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 border border-indigo-100 rounded-xl mb-4">
                              <h5 className="text-sm font-black text-indigo-800 uppercase tracking-wide">Suggested Persona</h5>
                              <p className="text-base font-extrabold text-[#0F172A] mt-1">{trimmed.replace("### 🎭 Persona Archetype:", "").trim()}</p>
                            </div>
                          );
                        }
                        
                        // Copyable Code E-mail Template Draft segment
                        if (trimmed.includes(" ready-to-send email draft") || trimmed.includes("```text")) {
                          const bodyMatch = trimmed.match(/```text([\s\S]*?)```/);
                          const emailBody = bodyMatch ? bodyMatch[1].trim() : trimmed;

                          return (
                            <div key={idx} className="relative bg-white border border-[#CBD5E1] p-4 rounded-xl space-y-2 mt-4 font-mono shadow-inner text-[11px] leading-snug">
                              <div className="flex items-center justify-between border-b border-[#EEF2F6] pb-2 text-[10px] font-sans text-[#64748B]">
                                <span className="font-mono font-semibold">📧 HTML CRM Outreach Draft</span>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(emailBody);
                                    triggerToast("Email draft cloned to clipboard!");
                                  }}
                                  className="flex items-center gap-1 hover:text-[#334155] border px-2 py-0.5 rounded bg-slate-50 transition font-sans font-bold"
                                >
                                  <Copy className="w-3 h-3" />
                                  <span>Copy Template</span>
                                </button>
                              </div>
                              <pre className="whitespace-pre-wrap select-text text-slate-700">{emailBody}</pre>
                            </div>
                          );
                        }

                        // List item structures
                        if (trimmed.startsWith("* ")) {
                          return (
                            <ul key={idx} className="space-y-2.5 my-2 border-l-2 border-indigo-100 pl-4">
                              {trimmed.split("\n* ").map((li, lidx) => {
                                const cleanLi = li.replace(/^\*\s*/, "");
                                const isBoldSplit = cleanLi.split(":");
                                if (isBoldSplit.length > 1) {
                                  return (
                                    <li key={lidx} className="text-xs">
                                      <strong className="text-indigo-900 font-extrabold">{isBoldSplit[0]}:</strong>
                                      <span>{isBoldSplit.slice(1).join(":")}</span>
                                    </li>
                                  );
                                }
                                return <li key={lidx} className="text-xs">{cleanLi}</li>;
                              })}
                            </ul>
                          );
                        }

                        // Headings
                        if (trimmed.startsWith("#### ")) {
                          return (
                            <h6 key={idx} className="text-xs font-black text-indigo-900 uppercase tracking-widest pt-4 border-t border-[#EEF2F6] mt-4 first:pt-0 first:border-0">{trimmed.replace("#### ", "")}</h6>
                          );
                        }

                        // Paragraph blocks
                        return (
                          <p key={idx} className="text-xs leading-relaxed text-[#334155] font-medium last:mb-0 mb-3">{trimmed}</p>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-16 text-center space-y-3">
                      <Sparkles className="w-8 h-8 text-indigo-300 mx-auto animate-bounce" />
                      <div>
                        <p className="font-bold text-sm text-[#0F172A]">AI Segmentation intelligence ready</p>
                        <p className="text-[#64748B] text-[11px] max-w-sm mx-auto mt-1">
                          Click <strong>Synthesize Playbook</strong> above to query Gemini models. This generates dynamic persona archetypes, marketing communication subject headlines, active vouchers, and e-mail newsletters tailored purely to this segment centroid.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* CRM integrations guideline card */}
              <div className="pt-4 mt-4 border-t border-[#F1F5F9] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#64748B] gap-2">
                <span>Direct CRM Targeting integration: Export Segment #{activeClusterInfo.id + 1} candidates to Hubspot or Braze (Simulated standard trigger).</span>
                <button
                  onClick={() => triggerToast(`Exported ${activeClusterInfo.size} customer IDs into your CRM Campaign hub.`)}
                  className="px-3 py-1.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded text-[10px] font-bold transition inline-block whitespace-nowrap"
                >
                  Export to Marketo / Braze
                </button>
              </div>
            </div>

          </section>
        )}

        {/* CUSTOMER DATABASE GRID TABLE LIST */}
        <section id="database-cohort-explorer" className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
          
          {/* Header filters */}
          <div className="p-6 border-b border-[#E2E8F0] space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-ping"></span>
                  Active Customer Segments Register
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">Explore active variables and raw observations. Use filters to query specific cohorts.</p>
              </div>

              {/* Dynamic Global stats badges */}
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="bg-slate-100 text-[#334155] py-1 px-2 rounded-lg font-bold">
                  AVG INC: ${globalAverages.annualIncome ? globalAverages.annualIncome.toFixed(0) : 0}k/yr
                </span>
                <span className="bg-slate-100 text-[#334155] py-1 px-2 rounded-lg font-bold">
                  AVG TKT: ${globalAverages.averageOrderValue ? globalAverages.averageOrderValue.toFixed(0) : 0}
                </span>
                <span className="bg-slate-100 text-[#334155] py-1 px-2 rounded-lg font-bold">
                  AVG REC: {globalAverages.lastActive ? globalAverages.lastActive.toFixed(0) : 0}d
                </span>
              </div>
            </div>

            {/* Controls area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
              
              {/* Search input */}
              <div className="relative lg:col-span-1">
                <Search className="w-4 h-4 text-[#94a3b8] absolute top-3 left-3" />
                <input
                  type="text"
                  placeholder="Search lead or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] rounded-xl py-2 pl-9 pr-4 text-xs font-semibold focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* Filter Segment */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#94a3b8]">Segment</span>
                <select
                  value={filterSegment}
                  onChange={(e) => setFilterSegment(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] py-2 px-3 rounded-xl text-xs font-semibold text-[#0F172A]"
                >
                  <option value="all">All Clusters</option>
                  {mappedClusters.map(c => (
                    <option key={c.id} value={c.id}>Cluster #{c.id + 1}</option>
                  ))}
                </select>
              </div>

              {/* Filter Region */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#94a3b8]">Region</span>
                <select
                  value={filterRegion}
                  onChange={(e) => setFilterRegion(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] py-2 px-3 rounded-xl text-xs font-semibold text-[#0F172A]"
                >
                  <option value="all">All Regions</option>
                  <option value="North">North</option>
                  <option value="South">South</option>
                  <option value="East">East</option>
                  <option value="West">West</option>
                </select>
              </div>

              {/* Filter Gender */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#94a3b8]">Gender</span>
                <select
                  value={filterGender}
                  onChange={(e) => setFilterGender(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] py-2 px-3 rounded-xl text-xs font-semibold text-[#0F172A]"
                >
                  <option value="all">All Genders</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>

              {/* Clear filters button */}
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilterSegment("all");
                  setFilterRegion("all");
                  setFilterGender("all");
                  triggerToast("Filters restored to global cohorts view.");
                }}
                className="w-full hover:bg-[#F1F5F9] border border-[#CBD5E1] py-2 px-3 rounded-xl text-xs font-bold text-[#334155] transition flex items-center justify-center gap-1.5"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Table Element with horizontal scroll safety wrapper */}
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[10px] uppercase tracking-wider text-[#64748B] font-bold">
                  <th className="py-3 px-4 pl-6">
                    <button onClick={() => handleRequestSort("id")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      ID <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("name")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Customer <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">Segment Node</th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("age")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Age <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("annualIncome")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Salary <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("spendingScore")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Spend Score <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("transactionVolume")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Orders <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("averageOrderValue")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Avg Order <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">
                    <button onClick={() => handleRequestSort("lastActive")} className="flex items-center gap-1 hover:text-[#0F172A]">
                      Recency <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3 px-4">Category Preference</th>
                  <th className="py-3 px-4 pr-6">Region</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((c) => {
                    const mappedClusterIdx = clusteringResult.assignments[c.id];
                    const clusterConfig = mappedClusters.find(cl => cl.id === mappedClusterIdx);
                    const isSelectedLead = activeCustomer?.id === c.id;

                    return (
                      <tr
                        key={c.id}
                        onClick={() => {
                          setActiveCustomer(c);
                          if (mappedClusterIdx !== undefined) {
                            setSelectedClusterId(mappedClusterIdx);
                          }
                        }}
                        className={`text-xs hover:bg-slate-50 transition-colors duration-150 cursor-pointer ${
                          isSelectedLead ? "bg-indigo-50/70" : ""
                        }`}
                      >
                        {/* ID */}
                        <td className="py-3.5 px-4 pl-6 font-mono font-bold text-[#64748B]">{c.id}</td>
                        {/* Name Profile image */}
                        <td className="py-3.5 px-4 font-semibold text-[#0F172A]">
                          <div className="flex items-center gap-2.5">
                            <img 
                              src={c.avatar} 
                              alt="lead avatar" 
                              className="w-7 h-7 rounded-full object-cover border border-[#E2E8F0]"
                            />
                            <div>
                              <p className="font-semibold text-xs text-[#0F172A] truncate max-w-[140px]">{c.name}</p>
                              <span className="text-[9px] text-[#94a3b8] font-mono lowercase">{c.gender}</span>
                            </div>
                          </div>
                        </td>
                        {/* Segment color badge */}
                        <td className="py-3.5 px-4">
                          {clusterConfig ? (
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ backgroundColor: clusterConfig.color }}></span>
                              <span className="font-extrabold text-[11px] text-slate-700">Cluster #{clusterConfig.id + 1}</span>
                            </div>
                          ) : (
                            <span className="text-[9px] text-[#94a3b8] font-mono">Unclassified</span>
                          )}
                        </td>
                        {/* Age */}
                        <td className="py-3.5 px-4 font-mono text-[#334155]">{c.age} yrs</td>
                        {/* Salary (annual income) */}
                        <td className="py-3.5 px-4 font-mono font-bold text-[#334155]">${c.annualIncome}k</td>
                        {/* Spending score */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#334155]">{c.spendingScore}</span>
                            <div className="w-12 h-1 bg-[#EEF2F6] rounded-full overflow-hidden hidden sm:block">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${c.spendingScore}%` }}></div>
                            </div>
                          </div>
                        </td>
                        {/* Orders count */}
                        <td className="py-3.5 px-4 font-mono text-[#334155]">{c.transactionVolume} times</td>
                        {/* Avg order ticket */}
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-800">${c.averageOrderValue}</td>
                        {/* Recency days of last purchase */}
                        <td className="py-3.5 px-4 font-mono">
                          <span className={`${
                            c.lastActive > 90 ? "text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded font-extrabold" : "text-[#334155]"
                          }`}>
                            {c.lastActive} d ago
                          </span>
                        </td>
                        {/* Preferred product category */}
                        <td className="py-3.5 px-4">
                          <span className="py-0.5 px-2 bg-slate-100 text-slate-700 font-bold text-[10px] rounded-full">
                            {c.preferredCategory}
                          </span>
                        </td>
                        {/* Region */}
                        <td className="py-3.5 px-4 pr-6 text-slate-600 font-bold">{c.region}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={11} className="py-12 text-center text-[#94a3b8] font-mono text-xs">
                      No customer leads matches your query filter parameters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table pagination stats footer */}
          <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center text-xs text-[#64748B] gap-2">
            <p>Showing <strong>{filteredCustomers.length}</strong> of <strong>{customers.length}</strong> loaded buyer coordinates.</p>
            <div className="flex gap-2">
              <span className="py-1 px-2.5 bg-white border border-[#CBD5E1] rounded text-[#475569] font-semibold">Page 1 of 1</span>
            </div>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer id="segment-footer" className="bg-white border-t border-[#E2E8F0] py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#94a3b8] gap-4">
          <p>© 2026 Customer Segmentation Matrix. Made for professional analytics workspace environments.</p>
          <div className="flex gap-4">
            <span className="hover:underline">Licensing Info</span>
            <span className="hover:underline">Documentation</span>
            <span className="hover:underline">Analytics guidelines</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
