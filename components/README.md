# Core Components

This directory contains reusable components that are central to the Hydrogen Data Governance Platform's functionality.

## Components Overview

### Dataset Components

#### `DatasetCard`
Displays a dataset with all its metadata, quality score, tags, and action buttons.

```tsx
import DatasetCard from '@/components/DatasetCard'

<DatasetCard 
  dataset={dataset} 
  index={0} // For animation delay
/>
```

#### `SearchBar`
Reusable search input with icon.

```tsx
import SearchBar from '@/components/SearchBar'

<SearchBar
  value={searchQuery}
  onChange={setSearchQuery}
  placeholder="Search datasets..."
/>
```

#### `CategoryFilter`
Filter buttons for dataset categories.

```tsx
import CategoryFilter from '@/components/CategoryFilter'

<CategoryFilter
  categories={['all', 'Production', 'Storage', 'Transport', 'Safety']}
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
/>
```

### Dashboard Components

#### `MetricCard`
Displays key metrics with icons and values.

```tsx
import MetricCard from '@/components/MetricCard'
import { Database } from 'lucide-react'

<MetricCard
  icon={Database}
  label="Total Datasets"
  value={523}
  color="primary" // or "hydrogen"
  index={0}
/>
```

#### `ActivityItem`
Displays activity feed items.

```tsx
import ActivityItem from '@/components/ActivityItem'

<ActivityItem
  action="New dataset uploaded"
  user="Dr. Sarah Chen"
  time="2 hours ago"
  type="upload" // upload | policy | audit | quality
  index={0}
/>
```

### Governance Components

#### `PolicyCard`
Displays governance policy information.

```tsx
import PolicyCard from '@/components/PolicyCard'

<PolicyCard
  policy={{
    id: 1,
    title: 'Data Classification Policy',
    status: 'Active',
    lastUpdated: '2024-01-15',
    compliance: 98,
    description: 'Policy description...'
  }}
  index={0}
/>
```

#### `ComplianceBadge`
Shows compliance status with icons.

```tsx
import ComplianceBadge from '@/components/ComplianceBadge'

<ComplianceBadge
  status="Compliant" // Compliant | Certified | Review | Non-Compliant
  score={98}
  showScore={true}
/>
```

### Utility Components

#### `QualityBadge`
Displays dataset quality scores.

```tsx
import QualityBadge from '@/components/QualityBadge'

<QualityBadge score={95} showIcon={true} />
```

#### `StatusBadge`
Generic status badge component.

```tsx
import StatusBadge from '@/components/StatusBadge'

<StatusBadge
  status="Active"
  variant="success" // default | success | warning | error | info
  size="md" // sm | md | lg
/>
```

#### `ProgressBar`
Animated progress bar for scores and metrics.

```tsx
import ProgressBar from '@/components/ProgressBar'

<ProgressBar
  value={85}
  max={100}
  showLabel={true}
  label="Compliance Score"
  color="primary" // primary | hydrogen | green | red | amber
  animated={true}
  delay={0}
/>
```

#### `DataTable`
Reusable table component for tabular data.

```tsx
import DataTable from '@/components/DataTable'

<DataTable
  data={audits}
  columns={[
    { key: 'type', header: 'Type' },
    { key: 'date', header: 'Date' },
    { 
      key: 'status', 
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />
    }
  ]}
  keyExtractor={(item) => item.id}
  emptyMessage="No audits found"
/>
```

## Component Features

- **Consistent Styling**: All components use the project's design system (glass-effect, gradients, etc.)
- **Animations**: Components include Framer Motion animations for smooth transitions
- **TypeScript**: Fully typed for better developer experience
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Responsive**: Mobile-first design that works on all screen sizes

## Usage Tips

1. **Import Types**: When using components with interfaces, import the types:
   ```tsx
   import DatasetCard, { Dataset } from '@/components/DatasetCard'
   ```

2. **Animation Delays**: Use the `index` prop for staggered animations in lists

3. **Customization**: Most components accept className props for additional styling

4. **Composition**: Components are designed to work together (e.g., QualityBadge inside DatasetCard)

## Integration Examples

### Datasets Page
```tsx
import DatasetCard from '@/components/DatasetCard'
import SearchBar from '@/components/SearchBar'
import CategoryFilter from '@/components/CategoryFilter'

// Use SearchBar and CategoryFilter in filters section
// Use DatasetCard in grid layout
```

### Dashboard Page
```tsx
import MetricCard from '@/components/MetricCard'
import ActivityItem from '@/components/ActivityItem'

// Use MetricCard for stats grid
// Use ActivityItem for activity feed
```

### Governance Page
```tsx
import PolicyCard from '@/components/PolicyCard'
import ComplianceBadge from '@/components/ComplianceBadge'
import ProgressBar from '@/components/ProgressBar'

// Use PolicyCard for policies grid
// Use ComplianceBadge and ProgressBar for standards
```

