export type CustomerGroup = "regular" | "premium" | "wholesale"
export type Gender = "male" | "female" | "other"
export type AddressType = "billing" | "shipping"
export type ProductStatus = "active" | "inactive" | "out_of_stock" | "discontinued"
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "returned" | "refunded"
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "partially_refunded"
export type PrescriptionStatus = "pending" | "verified" | "expired" | "used" | "rejected"
export type CouponType = "percentage" | "fixed_amount" | "free_shipping"
export type PaymentMethodType =
  | "credit_card"
  | "debit_card"
  | "paypal"
  | "bank_transfer"
  | "cash_on_delivery"
  | "digital_wallet"
export type InventoryTransactionType = "purchase" | "sale" | "adjustment" | "return" | "damage"
export type SettingType = "string" | "number" | "boolean" | "json"

// Database row interfaces
export interface CustomerRow {
  id: string
  email: string
  password_hash: string
  first_name: string
  last_name: string
  phone?: string
  date_of_birth?: Date
  gender?: Gender
  customer_group: CustomerGroup
  is_active: boolean
  email_verified: boolean
  email_verification_token?: string
  password_reset_token?: string
  password_reset_expires?: Date
  last_login?: Date
  created_at: Date
  updated_at: Date
}

export interface CategoryRow {
  id: string
  name: string
  slug: string
  description?: string
  parent_id?: string
  image?: string
  is_active: boolean
  sort_order: number
  seo_title?: string
  seo_description?: string
  created_at: Date
  updated_at: Date
}

export interface ProductRow {
  id: string
  name: string
  slug: string
  description?: string
  short_description?: string
  price: number
  discount_price?: number
  category_id?: string
  subcategory_id?: string
  brand?: string
  sku: string
  stock: number
  min_stock: number
  max_order_quantity?: number
  weight?: number
  length?: number
  width?: number
  height?: number
  is_prescription_required: boolean
  is_digital: boolean
  is_featured: boolean
  status: ProductStatus
  seo_title?: string
  seo_description?: string
  meta_keywords?: string
  created_at: Date
  updated_at: Date
}

export interface ProductImageRow {
  id: string
  product_id: string
  image_url: string
  alt_text?: string
  sort_order: number
  is_primary: boolean
  created_at: Date
}

export interface ProductTagRow {
  id: string
  product_id: string
  tag: string
  created_at: Date
}

export interface AddressRow {
  id: string
  customer_id: string
  type: AddressType
  first_name: string
  last_name: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  postal_code: string
  country: string
  phone?: string
  is_default: boolean
  created_at: Date
  updated_at: Date
}

export interface PrescriptionRow {
  id: string
  customer_id: string
  prescription_number: string
  doctor_name: string
  doctor_license?: string
  issue_date: Date
  expiry_date: Date
  status: PrescriptionStatus
  uploaded_file?: string
  verification_notes?: string
  verified_by?: string
  verified_at?: Date
  created_at: Date
  updated_at: Date
}

export interface PrescriptionMedicationRow {
  id: string
  prescription_id: string
  product_id: string
  quantity: number
  dosage?: string
  instructions?: string
  created_at: Date
}

export interface OrderRow {
  id: string
  order_number: string
  customer_id?: string
  status: OrderStatus
  subtotal: number
  tax_amount: number
  shipping_amount: number
  discount_amount: number
  total: number
  currency: string
  payment_method?: string
  payment_status: PaymentStatus
  payment_transaction_id?: string
  shipping_method?: string
  tracking_number?: string
  notes?: string
  prescription_required: boolean
  prescription_verified: boolean
  billing_address?: any // JSONB
  shipping_address?: any // JSONB
  shipped_at?: Date
  delivered_at?: Date
  created_at: Date
  updated_at: Date
}

export interface OrderItemRow {
  id: string
  order_id: string
  product_id?: string
  product_name: string
  product_sku: string
  quantity: number
  unit_price: number
  total_price: number
  prescription_id?: string
  created_at: Date
}

export interface CouponRow {
  id: string
  code: string
  name?: string
  description?: string
  type: CouponType
  value: number
  minimum_amount?: number
  maximum_discount?: number
  usage_limit?: number
  used_count: number
  valid_from: Date
  valid_to: Date
  is_active: boolean
  created_at: Date
  updated_at: Date
}

export interface ReviewRow {
  id: string
  product_id: string
  customer_id: string
  order_id?: string
  rating: number
  title?: string
  comment?: string
  is_verified_purchase: boolean
  is_approved: boolean
  helpful_count: number
  created_at: Date
  updated_at: Date
}

export interface ShippingRuleRow {
  id: string
  name: string
  regions: string[]
  weight_min?: number
  weight_max?: number
  price_min?: number
  price_max?: number
  shipping_cost: number
  free_shipping_threshold?: number
  estimated_days?: number
  is_active: boolean
  created_at: Date
  updated_at: Date
}

export interface PaymentMethodRow {
  id: string
  name: string
  type: PaymentMethodType
  is_active: boolean
  processing_fee?: number
  supported_currencies: string[]
  configuration?: any // JSONB
  created_at: Date
  updated_at: Date
}

export interface StoreSettingRow {
  id: string
  key: string
  value?: string
  type: SettingType
  description?: string
  created_at: Date
  updated_at: Date
}

export interface InventoryTransactionRow {
  id: string
  product_id: string
  type: InventoryTransactionType
  quantity: number
  reference_id?: string
  reference_type?: string
  notes?: string
  created_at: Date
}

export interface WishlistRow {
  id: string
  customer_id: string
  product_id: string
  created_at: Date
}
