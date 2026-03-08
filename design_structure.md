# Software Development Plan

---

# 1. UI / UX Design

| Priority | ID | Screen name | Description | Deadline | Assign To |
|---|---|---|---|---|---|
| High | DES_UI_01 | Home Page | Hero banner carousel, featured collections grid, best-selling carousel, flash sale with countdown, responsive footer | 09/03 | Ngân |
| High | DES_UI_02 | Product Listing | Responsive product grid, product cards, sticky filter panel, sorting bar, pagination |  | Ngân |
| High | DES_UI_03 | Product Detail | Image gallery, pricing, variant selectors, inventory status, product info accordion, review section |  | Ngân |
| High | DES_UI_04 | Virtual Try-On | Live camera mode, image upload mode, AR visualization overlay, save/share/add-to-cart actions |  | Thái Anh |
| High | DES_UI_05 | Checkout Cart | Cart item list, order summary, voucher input, proceed to checkout button |  | Chiến |
| High | DES_UI_06 | Payment | Checkout progress indicator, shipping module, payment gateway selection |  | Chiến |
| High | DES_UI_07 | Order Success | Success animation, order reference, purchase summary, track order button |  | Hiền |
| High | DES_UI_08 | Login / Register | Login form, register form, password toggle, forgot password |  | Hiền |
| High | DES_UI_09 | Account Profile | Avatar upload, editable profile fields, address book CRUD |  | Hiền |
| High | DES_UI_10 | Order History | Status tabs, order cards, detailed timeline view |  | Đôn |
| High | DES_UI_11 | Return & Review | RMA configuration, item selection, evidence upload |  | Đôn |
| High | DES_UI_12 | Wishlist | Product grid, add-to-cart action, remove-from-wishlist button |  | Đôn |
| High | DES_UI_13 | Staff List | Staff table with search and filtering |  |  |
| High | DES_UI_14 | Create/Edit Staff | Staff data entry form |  |  |
| High | DES_UI_15 | Staff Activation | Enable / disable staff account |  |  |
| High | DES_UI_16 | Voucher Management | Voucher creation and listing |  |  |
| High | DES_UI_17 | Banner Management | Manage homepage banners |  |  |
| High | DES_UI_18 | Featured Collection | Manage featured collections |  |  |
| High | DES_UI_19 | Featured Products | Select products for promotion |  |  |
| High | DES_UI_20 | Push Notification | Send notifications to customers |  |  |
| High | DES_UI_21 | Wishlist Analytics | Analyze most wishlisted products |  |  |
| High | DES_UI_22 | Product List | Admin product management table |  |  |
| High | DES_UI_23 | Product Create/Edit | Product creation workflow |  |  |
| High | DES_UI_24 | Inventory Management | Track inventory levels |  |  |
| High | DES_UI_25 | Collection Management | Manage product collections |  |  |
| High | DES_UI_26 | Incoming Orders | Order management table |  |  |
| High | DES_UI_27 | Revenue Reports | Revenue dashboard with charts |  |  |
| High | DES_UI_28 | Payment Verification | Payment confirmation queue |  |  |
| High | DES_UI_29 | Order Management | Full order lifecycle management |  |  |
| High | DES_UI_30 | RMA Management | Return and refund requests |  |  |
| High | DES_UI_31 | Feedback Moderation | Approve or reject reviews |  |  |
| High | DES_UI_32 | Customer Details | Customer profile and activity history |  |  |

---

# 2. Prototype Phase

| Priority | ID | Category | Task | Description |
|---|---|---|---|---|
| High | PRO_01 | Backend | Initialize Multi-Module Structure | Setup modules: `common`, `domain`, `admin`, `client` |
| High | PRO_02 | Backend | Database Configuration | MySQL connection using Hibernate |
| High | PRO_03 | Backend | Identity Entities | Account, Staff, Customer entities |
| High | PRO_04 | Backend | Product Entities | Product, Category, ProductVariant |
| High | PRO_05 | Backend | Order Entities | Orders, Payments, OrderStatusHistory |
| Medium | PRO_06 | Backend | Marketing Entities | Voucher, Banner, FeaturedCollection |
| High | PRO_07 | Frontend | Client UI Framework | Storefront UI using Thymeleaf |
| High | PRO_08 | Frontend | Admin UI Framework | Admin dashboard layout |
| Medium | PRO_09 | Backend | Error Handling | GlobalExceptionHandler |
| Medium | PRO_10 | Backend | SEO Utility | Slug generation |
| High | PRO_11 | Backend/Frontend | Staff CRUD | Staff management module |

---

# 3. Sprint 1

| Priority | ID | Task | Description |
|---|---|---|---|
| High | S1_ADM_01 | Staff Authorization | Role-based access control |
| High | S1_ADM_02 | Inventory Management | Manage stock by variant |
| High | S1_ADM_03 | Product Management | Product creation and editing |
| Medium | S1_ADM_04 | Voucher System | Discount voucher management |
| Medium | S1_ADM_05 | Collection Management | Product collections |
| Low | S1_ADM_06 | Banner CMS | Homepage banners |
| High | S1_CLI_01 | Customer Registration | Account creation |
| High | S1_CLI_02 | Product Search | Search and filter products |
| Low | S1_CLI_03 | Wishlist | Save favorite products |
| High | S1_CLI_04 | Shopping Cart | Persistent cart |
| High | S1_CLI_05 | Order Placement | Checkout flow |

---

# 4. Sprint 2

| Priority | ID | Task | Description |
|---|---|---|---|
| High | S2_ADM_01 | Payment Verification | Admin verifies payments |
| High | S2_ADM_02 | Inventory Sync | Deduct stock after payment |
| Medium | S2_ADM_03 | Return Approval | Handle refund requests |
| Medium | S2_ADM_04 | Voucher Validation | Prevent misuse |
| Medium | S2_ADM_05 | Review Moderation | Approve customer reviews |
| High | S2_CLI_01 | AJAX Security | Fix CSRF token issue |
| Medium | S2_CLI_02 | Order Tracking | Order timeline |
| High | S2_CLI_03 | Cart Sync | Validate stock |
| High | S2_CLI_04 | Payment Simulation | Mock payment gateway |
| Medium | S2_CLI_05 | Return Request | Submit return requests |

---

# 5. Sprint 3

| Priority | ID | Task | Description |
|---|---|---|---|
| Medium | S3_ADM_01 | Revenue Dashboard | Sales analytics |
| High | S3_ADM_02 | Inventory Locking | Prevent race condition |
| Medium | S3_ADM_03 | Customer Support | Inquiry management |
| High | S3_ADM_04 | SEO Optimization | Improve metadata |
| High | S3_CLI_01 | Query Optimization | Fix N+1 queries |
| High | S3_CLI_02 | Input Security | Prevent XSS |
| Medium | S3_CLI_03 | Virtual Try-On Demo | Prototype feature |
| Medium | S3_CLI_04 | Mobile Optimization | Improve responsiveness |

---

# 6. Final Deliverables

| Priority | ID | Task | Description |
|---|---|---|---|
| High | FIN_01 | Project Report | Academic research report |
| High | FIN_02 | Guidance Document | Installation guide |
| Medium | FIN_03 | UI Documentation | Screenshot documentation |
| High | FIN_04 | Presentation Slides | Final presentation |
| Low | FIN_05 | Packaging | Deliver final artifacts |

---

# 7. Risk Management

| Risk ID | Category | Description | Probability | Impact | Level | Mitigation |
|---|---|---|---|---|---|---|
| TR-01 | Technical | Multi-module build failure | High | High | Critical | Pull request review |
| TR-02 | Technical | AR integration complexity | High | Medium | High | Prototype first |
| TR-03 | Technical | CSRF errors | Medium | High | High | Attach token in AJAX |
| TR-04 | Technical | Performance issues | Medium | Medium | Medium | Query optimization |
| TM-01 | Team | Git vs SVN sync loss | Medium | High | High | Assign SVN manager |
| TM-02 | Team | API mismatch | Medium | High | High | Finalize ERD |
| TM-03 | Team | Missing documentation | High | Medium | High | Maintain wiki |
| RS-01 | Scope | UI time sink | High | High | Critical | Use UI framework |
| RS-02 | Scope | Scope creep | High | High | Critical | Focus on MVP |
| RS-03 | Scope | RMA ambiguity | Medium | High | High | Define workflow |
| DS-01 | Data | Inventory race condition | Medium | High | High | Transaction + locking |
| DS-02 | Data | Soft delete inconsistency | High | Medium | High | Hibernate filter |
| DS-03 | Security | XSS vulnerability | Medium | High | High | Escape input |
| DO-01 | Deployment | Environment mismatch | Medium | Medium | Medium | Shared config |
| DO-02 | Deployment | Deployment issues | Medium | Medium | Medium | Docker container |

---

# End of Document