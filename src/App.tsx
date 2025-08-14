import React, { useState, useEffect, useCallback } from 'react';

// Types
interface PurchaseOrder {
  id: string;
  buyer: string;
  eta: string;
  priority: 'High' | 'Medium' | 'Low';
  qty: number;
}

interface JobWorkEntry {
  type: 'OUT' | 'IN';
  party: string;
  date: string;
  lotNo: string;
  quantity: number;
  remarks: string;
}

// Mock API functions
const mockApi = {
  getPurchaseOrders: async (): Promise<PurchaseOrder[]> => {
    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {"id": "PO-1001", "buyer": "Arnav Textiles", "eta": "2025-08-16", "priority": "High", "qty": 1200},
      {"id": "PO-1002", "buyer": "Saanvi Knits", "eta": "2025-08-19", "priority": "Low", "qty": 800},
      {"id": "PO-1003", "buyer": "Textile Corp", "eta": "2025-08-20", "priority": "Medium", "qty": 950},
      {"id": "PO-1004", "buyer": "Cotton Mills Ltd", "eta": "2025-08-18", "priority": "High", "qty": 1500},
      {"id": "PO-1005", "buyer": "Fabric Solutions", "eta": "2025-08-22", "priority": "Low", "qty": 600},
      {"id": "PO-1006", "buyer": "Weave Industries", "eta": "2025-08-17", "priority": "Medium", "qty": 1100},
      {"id": "PO-1007", "buyer": "Thread Works", "eta": "2025-08-21", "priority": "High", "qty": 2000},
      {"id": "PO-1008", "buyer": "Yarn Suppliers", "eta": "2025-08-23", "priority": "Low", "qty": 750},
      {"id": "PO-1009", "buyer": "Denim Factory", "eta": "2025-08-24", "priority": "Medium", "qty": 1300},
      {"id": "PO-1010", "buyer": "Silk Merchants", "eta": "2025-08-25", "priority": "High", "qty": 900},
      {"id": "PO-1011", "buyer": "Modern Textiles", "eta": "2025-08-26", "priority": "Low", "qty": 650},
      {"id": "PO-1012", "buyer": "Fashion Hub", "eta": "2025-08-27", "priority": "Medium", "qty": 1050}
    ];
  },
  
  updatePurchaseOrder: async (id: string, updates: Partial<PurchaseOrder>): Promise<void> => {
    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log(`Updated PO ${id}:`, updates);
  },
  
  createJobWork: async (entry: JobWorkEntry): Promise<void> => {
    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log('Created job work entry:', entry);
  }
};

// Purchase Orders Table Component
const PurchaseOrdersTable: React.FC = () => {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [editingCell, setEditingCell] = useState<{id: string, field: string} | null>(null);
  const [editValue, setEditValue] = useState('');
  
  const pageSize = 10;

  useEffect(() => {
    loadPurchaseOrders();
  }, []);

  const loadPurchaseOrders = async () => {
    try {
      setLoading(true);
      const data = await mockApi.getPurchaseOrders();
      setOrders(data);
      setFilteredOrders(data);
    } catch (error) {
      console.error('Error loading purchase orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterOrders = useCallback(() => {
    let filtered = orders;
    
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.buyer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (priorityFilter !== 'All') {
      filtered = filtered.filter(order => order.priority === priorityFilter);
    }
    
    setFilteredOrders(filtered);
    setCurrentPage(1);
  }, [orders, searchTerm, priorityFilter]);

  useEffect(() => {
    filterOrders();
  }, [filterOrders]);

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredOrders.length / pageSize);

  const handleEdit = (id: string, field: string, currentValue: string) => {
    setEditingCell({ id, field });
    setEditValue(currentValue);
  };

  const handleSave = async () => {
    if (!editingCell) return;
    
    const { id, field } = editingCell;
    const updates: Partial<PurchaseOrder> = {};
    
    if (field === 'eta') {
      updates.eta = editValue;
    } else if (field === 'priority') {
      updates.priority = editValue as 'High' | 'Medium' | 'Low';
    }
    
    try {
      await mockApi.updatePurchaseOrder(id, updates);
      
      // Update local state
      setOrders(prev => prev.map(order => 
        order.id === id ? { ...order, ...updates } : order
      ));
      
      setEditingCell(null);
      setEditValue('');
    } catch (error) {
      console.error('Error updating purchase order:', error);
    }
  };

  const handleCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (loading) {
    return <div className="flex justify-center p-8">Loading...</div>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-gray-800">Purchase Orders</h2>
      
      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Search by Buyer
          </label>
          <input
            id="search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter buyer name..."
          />
        </div>
        <div>
          <label htmlFor="priority-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Filter by Priority
          </label>
          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                PO ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Buyer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                ETA
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                Quantity
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.map((order, index) => (
              <tr key={order.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b">
                  {order.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b">
                  {order.buyer}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b">
                  {editingCell?.id === order.id && editingCell?.field === 'eta' ? (
                    <input
                      type="date"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onBlur={handleSave}
                      onKeyDown={handleKeyDown}
                      className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    />
                  ) : (
                    <button
                      onClick={() => handleEdit(order.id, 'eta', order.eta)}
                      className="text-left hover:bg-gray-100 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      aria-label={`Edit ETA for ${order.id}`}
                    >
                      {order.eta}
                    </button>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b">
                  {editingCell?.id === order.id && editingCell?.field === 'priority' ? (
                    <select
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onBlur={handleSave}
                      onKeyDown={handleKeyDown}
                      className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  ) : (
                    <button
                      onClick={() => handleEdit(order.id, 'priority', order.priority)}
                      className={`text-left hover:bg-gray-100 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        order.priority === 'High' ? 'text-red-600 font-medium' :
                        order.priority === 'Medium' ? 'text-yellow-600 font-medium' :
                        'text-green-600 font-medium'
                      }`}
                      aria-label={`Edit priority for ${order.id}`}
                    >
                      {order.priority}
                    </button>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b">
                  {order.qty.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, filteredOrders.length)} of {filteredOrders.length} results
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  currentPage === page 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Job Work Entry Form Component
const JobWorkForm: React.FC = () => {
  const [formData, setFormData] = useState<JobWorkEntry>({
    type: 'OUT',
    party: '',
    date: '',
    lotNo: '',
    quantity: 0,
    remarks: ''
  });
  
  const [errors, setErrors] = useState<Partial<JobWorkEntry>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<JobWorkEntry> = {};
    
    if (!formData.party.trim()) {
      newErrors.party = 'Party is required';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!formData.lotNo.trim()) {
      newErrors.lotNo = 'Lot No is required';
    }
    
    if (formData.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await mockApi.createJobWork(formData);
      
      // Reset form
      setFormData({
        type: 'OUT',
        party: '',
        date: '',
        lotNo: '',
        quantity: 0,
        remarks: ''
      });
      
      setErrors({});
      setShowSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
      
    } catch (error) {
      console.error('Error creating job work entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof JobWorkEntry, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-gray-800">Job Work Entry</h2>
      
      {showSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-green-800">Job work entry created successfully!</p>
        </div>
      )}
      
      <div className="space-y-6 bg-white p-6 border border-gray-200 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Type *
            </label>
            <select
              id="type"
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value as 'OUT' | 'IN')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="OUT">OUT</option>
              <option value="IN">IN</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="party" className="block text-sm font-medium text-gray-700 mb-1">
              Party *
            </label>
            <input
              id="party"
              type="text"
              value={formData.party}
              onChange={(e) => handleChange('party', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.party ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Enter party name"
            />
            {errors.party && <p className="mt-1 text-sm text-red-600">{errors.party}</p>}
          </div>
          
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              Date *
            </label>
            <input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.date ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
          </div>
          
          <div>
            <label htmlFor="lotNo" className="block text-sm font-medium text-sm font-medium text-gray-700 mb-1">
              Lot No *
            </label>
            <input
              id="lotNo"
              type="text"
              value={formData.lotNo}
              onChange={(e) => handleChange('lotNo', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.lotNo ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Enter lot number"
            />
            {errors.lotNo && <p className="mt-1 text-sm text-red-600">{errors.lotNo}</p>}
          </div>
          
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
              Quantity *
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={formData.quantity || ''}
              onChange={(e) => handleChange('quantity', parseInt(e.target.value) || 0)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.quantity ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Enter quantity"
            />
            {errors.quantity && <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>}
          </div>
          
          <div>
            <label htmlFor="remarks" className="block text-sm font-medium text-gray-700 mb-1">
              Remarks
            </label>
            <textarea
              id="remarks"
              value={formData.remarks}
              onChange={(e) => handleChange('remarks', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter remarks (optional)"
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Entry'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'jobwork'>('orders');

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Purchase Orders & Job Work</h1>
            <nav className="flex space-x-4">
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  activeTab === 'orders'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Purchase Orders
              </button>
              <button
                onClick={() => setActiveTab('jobwork')}
                className={`px-4 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  activeTab === 'jobwork'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Job Work Entry
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'orders' ? <PurchaseOrdersTable /> : <JobWorkForm />}
      </main>
    </div>
  );
};

export default App;
