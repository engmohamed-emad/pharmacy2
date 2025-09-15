export interface Product {
  id: string
  name: string
  description: string
  price: number
  discountPrice?: number
  category: string
  subcategory?: string
  brand: string
  sku: string
  stock: number
  minStock: number
  images: string[]
  isPrescriptionRequired: boolean
  isDigital: boolean
  weight?: number
  dimensions?: {
    length: number
    width: number
    height: number
  }
  tags: string[]
  status: "active" | "inactive" | "out_of_stock"
  seoTitle?: string
  seoDescription?: string
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string
  image?: string
  isActive: boolean
  sortOrder: number
}

export interface Customer {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  dateOfBirth?: Date
  gender?: "male" | "female" | "other"
  customerGroup: "regular" | "premium" | "wholesale"
  addresses: Address[]
  prescriptions: Prescription[]
  isActive: boolean
  emailVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Address {
  id: string
  customerId: string
  type: "billing" | "shipping"
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone?: string
  isDefault: boolean
}

export interface Prescription {
  id: string
  customerId: string
  doctorName: string
  prescriptionNumber: string
  issueDate: Date
  expiryDate: Date
  medications: PrescriptionMedication[]
  status: "pending" | "verified" | "expired" | "used"
  uploadedFile?: string
}

export interface PrescriptionMedication {
  productId: string
  quantity: number
  dosage: string
  instructions: string
}

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "returned"
  items: OrderItem[]
  subtotal: number
  taxAmount: number
  shippingAmount: number
  discountAmount: number
  total: number
  currency: string
  billingAddress: Address
  shippingAddress: Address
  paymentMethod: string
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  shippingMethod: string
  trackingNumber?: string
  notes?: string
  prescriptionRequired: boolean
  prescriptionVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productSku: string
  quantity: number
  unitPrice: number
  totalPrice: number
  prescriptionId?: string
}

export interface CartItem {
  productId: string
  quantity: number
  prescriptionId?: string
}

export interface Coupon {
  id: string
  code: string
  type: "percentage" | "fixed_amount" | "free_shipping"
  value: number
  minimumAmount?: number
  maximumDiscount?: number
  usageLimit?: number
  usedCount: number
  validFrom: Date
  validTo: Date
  isActive: boolean
  applicableCategories?: string[]
  applicableProducts?: string[]
}

export interface Review {
  id: string
  productId: string
  customerId: string
  customerName: string
  rating: number
  title: string
  comment: string
  isVerifiedPurchase: boolean
  isApproved: boolean
  createdAt: Date
}

export interface ShippingRule {
  id: string
  name: string
  regions: string[]
  weightMin?: number
  weightMax?: number
  priceMin?: number
  priceMax?: number
  shippingCost: number
  freeShippingThreshold?: number
  estimatedDays: number
  isActive: boolean
}

export interface PaymentMethod {
  id: string
  name: string
  type: "credit_card" | "debit_card" | "paypal" | "bank_transfer" | "cash_on_delivery"
  isActive: boolean
  processingFee?: number
  supportedCurrencies: string[]
}

export interface StoreSettings {
  storeName: string
  storeDescription: string
  storeEmail: string
  storePhone: string
  storeAddress: Address
  currency: string
  timezone: string
  taxRate: number
  enableReviews: boolean
  enableWishlist: boolean
  enableCompareProducts: boolean
  minOrderAmount?: number
  maxOrderAmount?: number
  enableGuestCheckout: boolean
  requirePrescriptionUpload: boolean
}
