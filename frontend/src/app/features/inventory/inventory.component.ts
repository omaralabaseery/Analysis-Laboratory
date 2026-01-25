import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inventory',
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.scss'
})
export class InventoryComponent {
  title = 'Inventory';
  searchTerm = '';
  selectedCategory = 'All Category';
  showAddItemModal = false;
  showAddCategoryModal = false;
  viewMode: 'list' | 'category' | 'table' = 'list';
  selectedInventory: typeof this.inventoryItems[number] | null = null;
  selectedCategoryItem: typeof this.categoryCards[number] | null = null;

  summaryCards = [
    { label: 'Total Item', value: '178', change: '+15.3%', icon: 'cube', accent: 'blue' },
    { label: 'Low Stock', value: '9', change: '+15.3%', icon: 'chart', accent: 'orange' },
    { label: 'Pending Order', value: '23', change: '+15.3%', icon: 'cart', accent: 'purple' },
    { label: 'Critical', value: '3', change: '-5%', icon: 'alert', accent: 'red' }
  ];

  categories = ['All Category', 'PCR Test Kits', 'Sampling', 'Reagents', 'Consumables'];

  inventoryItems = [
    {
      name: 'PCR Test Kits',
      code: 'INV-001',
      category: 'Consumables',
      status: 'Low',
      statusTone: 'low',
      stockPercent: 25,
      min: 50,
      max: 1000,
      supplier: 'Medical Supplies Co',
      lastRestocked: '2024-11-05',
      expiryDate: '2026-01-31'
    },
    {
      name: 'Sample Collection Tubes',
      code: 'INV-002',
      category: 'Consumables',
      status: 'Good',
      statusTone: 'good',
      stockPercent: 60,
      min: 200,
      max: 1000,
      supplier: 'Lab Solutions Inc',
      lastRestocked: '2024-11-05',
      expiryDate: '2026-01-31'
    },
    {
      name: 'Sensitivity Test Strips',
      code: 'INV-003',
      category: 'Testing Kits',
      status: 'Critical',
      statusTone: 'critical',
      stockPercent: 15,
      min: 15,
      max: 100,
      supplier: 'Medical Supplies Co',
      lastRestocked: '2024-11-05',
      expiryDate: '2026-01-31'
    },
    {
      name: 'Sterile Gloves',
      code: 'INV-004',
      category: 'Consumables',
      status: 'Good',
      statusTone: 'good',
      stockPercent: 55,
      min: 100,
      max: 1000,
      supplier: 'Lab Equipment Ltd',
      lastRestocked: '2024-11-05',
      expiryDate: '2026-01-31'
    },
    {
      name: 'ELISA Kits',
      code: 'INV-005',
      category: 'Consumables',
      status: 'Good',
      statusTone: 'good',
      stockPercent: 70,
      min: 50,
      max: 100,
      supplier: 'Lab Solutions Inc',
      lastRestocked: '2024-11-05',
      expiryDate: '2026-01-31'
    }
  ];

  categoryCards = [
    { name: 'Extraction Kit', accent: 'blue', code: 'INV-001', stock: '226/300', expiry: '2026-01-31' },
    { name: 'Real time PCR', accent: 'purple', code: 'INV-002', stock: '221/300', expiry: '2026-01-31' },
    { name: 'Primer', accent: 'green', code: 'INV-003', stock: '220/300', expiry: '2026-01-31' },
    { name: 'qPCR', accent: 'orange', code: 'INV-004', stock: '224/300', expiry: '2026-01-31' }
  ];

  categoryItemsMap: Record<string, typeof this.categoryCards> = {
    'PCR Test Kits': [
      { name: 'Extraction Kit', accent: 'blue', code: 'INV-001', stock: '226/300', expiry: '2026-01-31' },
      { name: 'Real time PCR', accent: 'purple', code: 'INV-002', stock: '221/300', expiry: '2026-01-31' },
      { name: 'Primer', accent: 'green', code: 'INV-003', stock: '220/300', expiry: '2026-01-31' },
      { name: 'qPCR', accent: 'orange', code: 'INV-004', stock: '224/300', expiry: '2026-01-31' }
    ]
  };

  tableItemsMap: Record<string, typeof this.tableItems> = {
    'Extraction Kit': [
      {
        name: 'Extraction Kit List',
        supplier: 'Green Valley Farm',
        stock: 80,
        expiration: '2024-12-01',
        dateReceived: 'Nov 22, 2024',
        quantity: 70,
        statusTone: 'good'
      },
      {
        name: 'Viral Purification Kit',
        supplier: 'Green Valley Farm',
        stock: 60,
        expiration: '2024-12-01',
        dateReceived: 'Nov 22, 2024',
        quantity: 45,
        statusTone: 'warning'
      },
      {
        name: 'Swab Collection Kits',
        supplier: 'Green Valley Farm',
        stock: 65,
        expiration: '2024-12-01',
        dateReceived: 'Nov 22, 2024',
        quantity: 55,
        statusTone: 'warning'
      },
      {
        name: 'Sample Transport Media',
        supplier: 'Green Valley Farm',
        stock: 65,
        expiration: '2024-12-01',
        dateReceived: 'Nov 22, 2024',
        quantity: 35,
        statusTone: 'critical'
      }
    ]
  };

  tableItems = [
    {
      name: 'Extraction Kit List',
      supplier: 'Green Valley Farm',
      stock: 80,
      expiration: '2024-12-01',
      dateReceived: 'Nov 22, 2024',
      quantity: 70,
      statusTone: 'good'
    },
    {
      name: 'Viral Purification Kit',
      supplier: 'Green Valley Farm',
      stock: 60,
      expiration: '2024-12-01',
      dateReceived: 'Nov 22, 2024',
      quantity: 45,
      statusTone: 'warning'
    },
    {
      name: 'Swab Collection Kits',
      supplier: 'Green Valley Farm',
      stock: 65,
      expiration: '2024-12-01',
      dateReceived: 'Nov 22, 2024',
      quantity: 55,
      statusTone: 'warning'
    },
    {
      name: 'Sample Transport Media',
      supplier: 'Green Valley Farm',
      stock: 65,
      expiration: '2024-12-01',
      dateReceived: 'Nov 22, 2024',
      quantity: 35,
      statusTone: 'critical'
    }
  ];

  newItem = {
    name: '',
    code: '',
    category: '',
    stockMin: '',
    stockMax: '',
    lastRestocked: '',
    expiryDate: '',
    notes: ''
  };

  newCategory = {
    name: '',
    categoryId: '',
    status: '',
    stockMin: '',
    stockMax: '',
    lastProduced: '',
    lastExpired: '',
    quantity: '',
    notes: ''
  };

  get filteredItems() {
    const term = this.searchTerm.trim().toLowerCase();
    return this.inventoryItems.filter(item => {
      const matchesTerm = !term || item.name.toLowerCase().includes(term) || item.code.toLowerCase().includes(term);
      const matchesCategory = this.selectedCategory === 'All Category' || item.category === this.selectedCategory;
      return matchesTerm && matchesCategory;
    });
  }

  get selectedCategoryItems() {
    if (!this.selectedInventory) {
      return [];
    }
    return this.categoryItemsMap[this.selectedInventory.name] ?? [];
  }

  get selectedTableItems() {
    if (!this.selectedCategoryItem) {
      return [];
    }
    return this.tableItemsMap[this.selectedCategoryItem.name] ?? [];
  }

  openCategoryView(item: typeof this.inventoryItems[number]) {
    this.selectedInventory = item;
    this.selectedCategoryItem = null;
    this.viewMode = 'category';
  }

  openTableView(item: typeof this.categoryCards[number]) {
    this.selectedCategoryItem = item;
    this.viewMode = 'table';
  }

  backToList() {
    this.viewMode = 'list';
    this.selectedInventory = null;
    this.selectedCategoryItem = null;
  }

  backToCategory() {
    this.viewMode = 'category';
    this.selectedCategoryItem = null;
  }

  openAddItemModal() {
    this.showAddItemModal = true;
  }

  closeAddItemModal() {
    this.showAddItemModal = false;
  }

  openAddCategoryModal() {
    this.showAddCategoryModal = true;
  }

  closeAddCategoryModal() {
    this.showAddCategoryModal = false;
  }

  submitNewItem() {
    this.showAddItemModal = false;
  }

  submitNewCategory() {
    this.showAddCategoryModal = false;
  }

  getStockDisplay(item: typeof this.inventoryItems[number]): string {
    const current = Math.round((item.stockPercent / 100) * item.max);
    const unit = item.name.includes('Kits') ? 'boxes' : 
                 item.name.includes('Tubes') ? 'pieces' : 
                 item.name.includes('Strips') ? 'packs' : 
                 item.name.includes('Gloves') ? 'pairs' : 'units';
    return `${current}/${item.max} ${unit}`;
  }

  currentPage = 1;
  itemsPerPage = 5;
  totalItems = 5;
  Math = Math; // Expose Math to template

  onSearch() {
    console.log('Search inventory:', this.searchTerm);
    // Search logic is handled by filteredItems getter
  }

  onFilterChange() {
    console.log('Filter inventory by:', this.selectedCategory);
    // Filter logic is handled by filteredItems getter
  }

  constructor(private router: Router) {}

  handleBack() {
    this.router.navigate(['/dashboard']);
  }

  onExport() {
    console.log('Export inventory');
  }

  onView(item: typeof this.inventoryItems[number]) {
    console.log('View item:', item);
  }

  onEdit(item: typeof this.inventoryItems[number]) {
    console.log('Edit item:', item);
  }

  onDelete(item: typeof this.inventoryItems[number]) {
    console.log('Delete item:', item);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  getStatusBadgeClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'low':
        return 'status-low';
      case 'good':
        return 'status-good';
      case 'critical':
        return 'status-critical';
      default:
        return '';
    }
  }

  getCardIconBg(accent: string): string {
    switch (accent) {
      case 'blue':
        return '#E8F1FF';
      case 'orange':
        return '#FFF1E6';
      case 'purple':
        return '#F2E9FF';
      case 'red':
        return '#FFE9EA';
      default:
        return '#E8F1FF';
    }
  }
}

