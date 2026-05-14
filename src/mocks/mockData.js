// ============================================================
// MOCK DATA — mirrors the real API response shape exactly.
// Swap MOCK_MODE in /src/services/api.js to go live.
// ============================================================

export const MOCK_USER = {
  id: 'user-001',
  name: 'Priya Sharma',
  email: 'priya.sharma@appasamy.com',
  role: 'admin',      // toggle to 'user' to test non-admin view
  status: 'approved', // toggle to 'pending' | 'rejected'
  avatar: 'PS',
};

export const MOCK_FIELD_GROUPS = [
  {
    id: 'group-001',
    name: 'Sales',
    color: '#6366f1',
    description: 'Sales and revenue fields',
    sort_order: 1,
    fields: [
      { id: 'sales_amount',   label: 'Sales Amount',   data_type: 'number', is_aggregatable: true  },
      { id: 'invoice_date',   label: 'Invoice Date',   data_type: 'date',   is_aggregatable: false },
      { id: 'invoice_number', label: 'Invoice Number', data_type: 'text',   is_aggregatable: false },
      { id: 'customer_name',  label: 'Customer Name',  data_type: 'text',   is_aggregatable: false },
    ],
  },
  {
    id: 'group-002',
    name: 'Inventory',
    color: '#10b981',
    description: 'Stock and product fields',
    sort_order: 2,
    fields: [
      { id: 'product_code',  label: 'Product Code',   data_type: 'text',   is_aggregatable: false },
      { id: 'product_name',  label: 'Product Name',   data_type: 'text',   is_aggregatable: false },
      { id: 'stock_qty',     label: 'Stock Quantity', data_type: 'number', is_aggregatable: true  },
      { id: 'unit_price',    label: 'Unit Price',     data_type: 'number', is_aggregatable: true  },
    ],
  },
  {
    id: 'group-003',
    name: 'Logistics',
    color: '#f59e0b',
    description: 'Delivery and dispatch fields',
    sort_order: 3,
    fields: [
      { id: 'dispatch_date', label: 'Dispatch Date', data_type: 'date', is_aggregatable: false },
      { id: 'region',        label: 'Region',        data_type: 'text', is_aggregatable: false },
      { id: 'driver_name',   label: 'Driver Name',   data_type: 'text', is_aggregatable: false },
    ],
  },
];

export const MOCK_PREVIEW_ROWS = [
  { sales_amount:'12500', invoice_date:'2025-01-15', invoice_number:'INV-001', customer_name:'Chennai Traders',  product_code:'PRD-101', product_name:'Rice 25kg',  stock_qty:'200', unit_price:'850',  dispatch_date:'2025-01-16', region:'South', driver_name:'Rajan' },
  { sales_amount:'8750',  invoice_date:'2025-01-17', invoice_number:'INV-002', customer_name:'Madurai Stores',  product_code:'PRD-102', product_name:'Wheat 50kg', stock_qty:'150', unit_price:'1200', dispatch_date:'2025-01-18', region:'South', driver_name:'Kumar' },
  { sales_amount:'22000', invoice_date:'2025-01-20', invoice_number:'INV-003', customer_name:'Coimbatore Co.', product_code:'PRD-103', product_name:'Sugar 10kg', stock_qty:'80',  unit_price:'420',  dispatch_date:'2025-01-21', region:'West',  driver_name:'Siva'  },
  { sales_amount:'5100',  invoice_date:'2025-01-22', invoice_number:'INV-004', customer_name:'Salem Suppliers',product_code:'PRD-104', product_name:'Oil 5L',     stock_qty:'300', unit_price:'650',  dispatch_date:'2025-01-23', region:'North', driver_name:'Arjun' },
  { sales_amount:'18900', invoice_date:'2025-01-25', invoice_number:'INV-005', customer_name:'Trichy Mart',    product_code:'PRD-105', product_name:'Dal 1kg',    stock_qty:'500', unit_price:'120',  dispatch_date:'2025-01-26', region:'East',  driver_name:'Babu'  },
];

export const MOCK_QUICK_REPORTS = [
  { id:'qr-001', name:'Monthly Sales Summary',  description:'Total sales grouped by month and region',     last_run_at:'2025-04-30T10:00:00Z' },
  { id:'qr-002', name:'Low Stock Alert',         description:'Products with stock quantity below threshold', last_run_at:'2025-05-01T08:30:00Z' },
  { id:'qr-003', name:'Pending Dispatches',      description:'Orders dispatched but not yet delivered',      last_run_at: null },
];

export const MOCK_SAVED_COMBINATIONS = [
  { id:'sc-001', name:'Invoice + Customer',  description:'Standard invoice view',  created_by:{ name:'Priya Sharma' }, created_at:'2025-03-10T09:00:00Z', field_ids:['invoice_number','invoice_date','customer_name','sales_amount'], filters:{} },
  { id:'sc-002', name:'Stock Overview',      description:'Products with pricing',  created_by:{ name:'Admin User'   }, created_at:'2025-03-12T11:00:00Z', field_ids:['product_code','product_name','stock_qty','unit_price'],           filters:{} },
];

export const MOCK_SHARED_REPORTS = [
  { id:'sr-001', name:'Q1 2025 Sales Export', shared_by:{ name:'Priya Sharma' }, shared_at:'2025-04-01T12:00:00Z', field_ids:['invoice_date','customer_name','sales_amount','region'], row_count:412 },
  { id:'sr-002', name:'April Dispatch Log',   shared_by:{ name:'Admin User'   }, shared_at:'2025-05-02T09:30:00Z', field_ids:['dispatch_date','driver_name','region','product_name'],  row_count:87  },
];

export const MOCK_PENDING_USERS = [
  { id:'user-002', name:'Anbu Selvan',  email:'anbu@appasamy.com',   created_at:'2025-05-10T08:00:00Z' },
  { id:'user-003', name:'Meena Pillai', email:'meena@appasamy.com',  created_at:'2025-05-11T14:30:00Z' },
  { id:'user-004', name:'Karthi Raja',  email:'karthi@appasamy.com', created_at:'2025-05-12T10:15:00Z' },
];

export const MOCK_ALL_USERS = [
  { id:'user-001', name:'Priya Sharma', email:'priya.sharma@appasamy.com', role:'admin', status:'approved', created_at:'2025-01-01T00:00:00Z' },
  { id:'user-002', name:'Anbu Selvan',  email:'anbu@appasamy.com',         role:'user',  status:'pending',  created_at:'2025-05-10T08:00:00Z' },
  { id:'user-003', name:'Meena Pillai', email:'meena@appasamy.com',        role:'user',  status:'pending',  created_at:'2025-05-11T14:30:00Z' },
  { id:'user-004', name:'Karthi Raja',  email:'karthi@appasamy.com',       role:'user',  status:'pending',  created_at:'2025-05-12T10:15:00Z' },
  { id:'user-005', name:'Ravi Kumar',   email:'ravi@appasamy.com',         role:'user',  status:'approved', created_at:'2025-02-15T09:00:00Z' },
  { id:'user-006', name:'Deepa Nair',   email:'deepa@appasamy.com',        role:'user',  status:'rejected', created_at:'2025-03-01T11:00:00Z' },
];
