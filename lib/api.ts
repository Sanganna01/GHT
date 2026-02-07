const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Dataset {
  id: number;
  title: string;
  description: string;
  category: string;
  size: string;
  records: number;
  lastUpdated: string;
  author: string;
  downloads: number;
  quality: number;
  tags: string[];
}

export interface DashboardStats {
  totalDatasets: number;
  activeUsers: number;
  complianceScore: number;
  dataQuality: number;
}

export const api = {
  // Datasets
  async getDatasets(search?: string, category?: string): Promise<Dataset[]> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    
    const response = await fetch(`${API_BASE_URL}/api/datasets?${params.toString()}`);
    if (!response.ok) throw new Error('Failed to fetch datasets');
    return response.json();
  },

  async getDataset(id: number): Promise<Dataset> {
    const response = await fetch(`${API_BASE_URL}/api/datasets/${id}`);
    if (!response.ok) throw new Error('Failed to fetch dataset');
    return response.json();
  },

  async downloadDataset(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/datasets/${id}/download`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to record download');
  },

  // Dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/stats`);
    if (!response.ok) throw new Error('Failed to fetch dashboard stats');
    return response.json();
  },

  // Governance
  async getPolicies() {
    const response = await fetch(`${API_BASE_URL}/api/governance/policies`);
    if (!response.ok) throw new Error('Failed to fetch policies');
    return response.json();
  },

  // Analytics
  async getUsageAnalytics() {
    const response = await fetch(`${API_BASE_URL}/api/analytics/usage`);
    if (!response.ok) throw new Error('Failed to fetch analytics');
    return response.json();
  },
};

