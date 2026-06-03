import { useState, lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { LayoutProvider } from "./contexts/LayoutContext";
import { PermissionsProvider } from "./contexts/PermissionsContext";
import { ActionLayoutProvider } from "./contexts/ActionLayoutContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { EnhancedSelectProvider } from "./providers/EnhancedSelectProvider";
import "./styles/enhanced-select.css";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { isAuthenticated } from "@/utils/auth";
import { LoginPageWrapper } from "./components/LoginPageWrapper";
import { Provider } from "react-redux";
import { store } from "./store/store";

// ─── Items ───────────────────────────────────────────────────────────────────
const ItemsDashboard = lazy(() => import("./pages/ClubManagement/ItemsDashboard"));
const ItemsAdd = lazy(() => import("./pages/ClubManagement/ItemsAdd"));
const ItemsEdit = lazy(() => import("./pages/ClubManagement/ItemsEdit"));
const ItemsDetails = lazy(() => import("./pages/ClubManagement/ItemsDetails"));

// ─── Customers ───────────────────────────────────────────────────────────────
const CustomersDashboard = lazy(() => import("./pages/ClubManagement/CustomersDashboard"));
const CustomersAdd = lazy(() => import("./pages/ClubManagement/CustomersAdd"));
const CustomersEdit = lazy(() => import("./pages/ClubManagement/CustomersEdit"));
const CustomersDetails = lazy(() => import("./pages/ClubManagement/CustomersDetails").then(m => ({ default: m.CustomersDetails })));

// ─── Invoices ────────────────────────────────────────────────────────────────
const InvoiceDashboardAccounting = lazy(() => import("./pages/ClubManagement/InvoiceDashboard").then(m => ({ default: m.InvoiceDashboardAccounting })));
const InvoiceAdd = lazy(() => import("./pages/ClubManagement/InvoiceAdd").then(m => ({ default: m.InvoiceAdd })));
const EditInvoicePage = lazy(() => import("./pages/EditInvoicePage").then(m => ({ default: m.EditInvoicePage })));
const InvoiceDashboardDetailsPage = lazy(() => import("./pages/ClubManagement/InvoiceDashboardDetailsPage").then(m => ({ default: m.InvoiceDashboardDetailsPage })));
const RetainerInvoicesDashboard = lazy(() => import("./pages/RetainerInvoicesDashboard").then(m => ({ default: m.RetainerInvoicesDashboard })));
const CreateRetainerInvoicePage = lazy(() => import("./pages/CreateRetainerInvoicePage").then(m => ({ default: m.CreateRetainerInvoicePage })));
const ImportRetainerInvoicesPage = lazy(() => import("./pages/ImportRetainerInvoicesPage").then(m => ({ default: m.ImportRetainerInvoicesPage })));
const InvoiceApprovalsPage = lazy(() => import("./pages/InvoiceApprovalsPage").then(m => ({ default: m.InvoiceApprovalsPage })));
const AddInvoiceApprovalsPage = lazy(() => import("./pages/settings/AddInvoiceApprovalsPage").then(m => ({ default: m.AddInvoiceApprovalsPage })));
const EditInvoiceApprovalsPage = lazy(() => import("./pages/settings/EditInvoiceApprovalsPage").then(m => ({ default: m.EditInvoiceApprovalsPage })));

// ─── Recurring Invoices ───────────────────────────────────────────────────────
const RecurringInvoicesListPage = lazy(() => import("./pages/ClubManagement/RecurringInvoicesListPage").then(m => ({ default: m.RecurringInvoicesListPage })));
const RecurringInvoicesCreatePage = lazy(() => import("./pages/ClubManagement/RecurringInvoicesCreatePage"));
const EditRecurringInvoicePage = lazy(() => import("./pages/EditRecurringInvoicePage").then(m => ({ default: m.EditRecurringInvoicePage })));
const RecurringInvoiceDetailsPage = lazy(() => import("./pages/ClubManagement/RecurringInvoiceDetails"));

// ─── Quotes ──────────────────────────────────────────────────────────────────
const QuotesDashboard = lazy(() => import("./pages/ClubManagement/QuotesDashboard").then(m => ({ default: m.QuotesDashboard })));
const QuotesAdd = lazy(() => import("./pages/ClubManagement/QuotesAdd").then(m => ({ default: m.QuotesAdd })));
const QuotesEdit = lazy(() => import("./pages/ClubManagement/QuotesEdit").then(m => ({ default: m.QuotesEdit })));
const QuotesDetails = lazy(() => import("./pages/ClubManagement/QuotesDetails").then(m => ({ default: m.QuotesDetails })));

// ─── Sales Orders ─────────────────────────────────────────────────────────────
const SalesOrderListPage = lazy(() => import("./pages/SalesOrderListPage").then(m => ({ default: m.SalesOrderListPage })));
const SalesOrderCreatePage = lazy(() => import("./pages/SalesOrderCreatePage").then(m => ({ default: m.SalesOrderCreatePage })));
const SalesOrderDetailPage = lazy(() => import("./pages/SalesOrderDetailPage").then(m => ({ default: m.SalesOrderDetailPage })));
const EditSalesOrderPage = lazy(() => import("./pages/EditSalesOrderPage").then(m => ({ default: m.EditSalesOrderPage })));

// ─── Delivery Challans ────────────────────────────────────────────────────────
const DeliveryChallansDashboard = lazy(() => import("./pages/ClubManagement/DeliveryChallansDashboard").then(m => ({ default: m.DeliveryChallansDashboard })));
const DeliveryChallansAdd = lazy(() => import("./pages/ClubManagement/DeliveryChallansAdd").then(m => ({ default: m.DeliveryChallansAdd })));

// ─── Payments Received ────────────────────────────────────────────────────────
const PaymentsReceivedListPage = lazy(() => import("./pages/PaymentsReceivedListPage"));
const RecordPaymentPage = lazy(() => import("./pages/RecordPaymentPage"));
const EditPaymentReceivedPage = lazy(() => import("./pages/EditPaymentReceivedPage").then(m => ({ default: m.EditPaymentReceivedPage })));
const PaymentReceivedDetailsPage = lazy(() => import("./pages/PaymentReceivedDetailsPage"));

// ─── Credit Notes ─────────────────────────────────────────────────────────────
const CreditNoteListPage = lazy(() => import("./pages/ClubManagement/CreditNoteListPage"));
const CreditNoteAddPage = lazy(() => import("./pages/ClubManagement/CreditNoteAddPage").then(m => ({ default: m.CreditNoteAddPage })));
const CreditNoteDetailPage = lazy(() => import("./pages/ClubManagement/CreditNoteDetailPage"));
const CreditNoteEditPage = lazy(() => import("./pages/ClubManagement/CreditNoteEditPage").then(m => ({ default: m.CreditNoteEditPage })));

// ─── Vendor ───────────────────────────────────────────────────────────────────
const VendorPage = lazy(() => import("./pages/VendorPage").then(m => ({ default: m.VendorPage })));
const AddVendorPage = lazy(() => import("./pages/AddVendorPage").then(m => ({ default: m.AddVendorPage })));
const EditVendorPage = lazy(() => import("./pages/EditVendorPage").then(m => ({ default: m.EditVendorPage })));
const DetailsVendorPage = lazy(() => import("./pages/DetailsVendorPage"));

// ─── Purchase Orders ──────────────────────────────────────────────────────────
const PurchaseOrderListPage = lazy(() => import("./pages/PurchaseOrderListPage").then(m => ({ default: m.PurchaseOrderListPage })));
const PurchaseOrderCreatePage = lazy(() => import("./pages/PurchaseOrderCreatePage").then(m => ({ default: m.PurchaseOrderCreatePage })));
const PurchaseOrderDetailPage = lazy(() => import("./pages/PurchaseOrderDetailPage").then(m => ({ default: m.PurchaseOrderDetailPage })));
const PurchaseOrderEditPage = lazy(() => import("./pages/Accounting/PurchaseOrderEdit").then(m => ({ default: m.PurchaseOrderEditPage })));

// ─── Bills ────────────────────────────────────────────────────────────────────
const BillListPage = lazy(() => import("./pages/BillListPage").then(m => ({ default: m.BillListPage })));
const BillCreatePage = lazy(() => import("./pages/BillCreatePage").then(m => ({ default: m.BillCreatePage })));
const BillDetailPage = lazy(() => import("./pages/BillDetailPage").then(m => ({ default: m.BillDetailPage })));
const BillEdit = lazy(() => import("./pages/ClubManagement/BillEdit"));

// ─── Recurring Bills ──────────────────────────────────────────────────────────
const RecurringBillsDashboard = lazy(() => import("./pages/ClubManagement/RecurringBillsDashboard").then(m => ({ default: m.RecurringBillsDashboard })));
const RecurringBillCreatePage = lazy(() => import("./pages/ClubManagement/RecurringBillCreatePage").then(m => ({ default: m.RecurringBillCreatePage })));
const RecurringBillDetails = lazy(() => import("./pages/ClubManagement/RecurringBillDetails"));
const RecurringBillEdit = lazy(() => import("./pages/ClubManagement/RecurringBillEdit").then(m => ({ default: m.RecurringBillEdit })));

// ─── Expenses ─────────────────────────────────────────────────────────────────
const ExpenseListPage = lazy(() => import("./pages/ExpenseListPage").then(m => ({ default: m.ExpenseListPage })));
const ExpenseCreatePage = lazy(() => import("./pages/ExpenseCreatePage").then(m => ({ default: m.ExpenseCreatePage })));
const ExpenseDetailPage = lazy(() => import("./pages/ExpenseDetailPage").then(m => ({ default: m.ExpenseDetailPage })));
const ExpenseEditPage = lazy(() => import("./pages/ExpenseEditPage").then(m => ({ default: m.ExpenseEditPage })));

// ─── Recurring Expenses ───────────────────────────────────────────────────────
const RecurringExpensesListPage = lazy(() => import("./pages/ClubManagement/RecurringExpensesListPage"));
const NewRecurringExpensePage = lazy(() => import("./pages/New Recurring Expense"));
const RecurringExpenseDetailPage = lazy(() => import("./pages/ClubManagement/RecurringExpenseDetailPage"));

// ─── Payments Made ────────────────────────────────────────────────────────────
const PaymentsMadePage = lazy(() => import("./pages/PaymentsMadePage"));
const CreatePaymentPage = lazy(() => import("./pages/CreatePaymentPage"));
const PaymentMadeDetailsPage = lazy(() => import("./pages/components/PaymentDetailView"));
const PaymentLinksDashboard = lazy(() => import("./pages/PaymentLinksDashboard").then(m => ({ default: m.PaymentLinksDashboard })));

// ─── Vendor Credits ───────────────────────────────────────────────────────────
const VendorCreditsListPage = lazy(() => import("./pages/ClubManagement/VendorCreditsListPage"));
const VendorCreditsAdd = lazy(() => import("./pages/ClubManagement/VendorCreditsAdd").then(m => ({ default: m.VendorCreditsAdd })));
const VendorCreditDetails = lazy(() => import("./pages/ClubManagement/VendorCreditDetails"));
const VendorCreditsEdit = lazy(() => import("./pages/ClubManagement/VendorCreditsEdit").then(m => ({ default: m.VendorCreditsEdit })));

// ─── Journals & Transactions ─────────────────────────────────────────────────
const ManualJournalDashboard = lazy(() => import("./pages/ClubManagement/ManualJournalDashboard"));
const ManualJournalAdd = lazy(() => import("./pages/ClubManagement/ManualJournalAdd"));
const ManualJournalDetails = lazy(() => import("./pages/ClubManagement/ManualJournalDetails").then(m => ({ default: m.ManualJournalDetails })));
const ManualJournalEdit = lazy(() => import("./pages/ClubManagement/ManualJournalEdit"));
const RecurringJournalDashboard = lazy(() => import("./pages/ClubManagement/RecurringJournalDashboard"));
const RecurringJournalAdd = lazy(() => import("./pages/ClubManagement/RecurringJournalAdd"));
const RecurringJournalDetails = lazy(() => import("./pages/ClubManagement/RecurringJournalDetails"));
const TransactionsDashboard = lazy(() => import("./pages/ClubManagement/TransactionsDashboard"));
const TransactionsAdd = lazy(() => import("./pages/ClubManagement/TransationsAdd"));
const TransactionsDetails = lazy(() => import("./pages/ClubManagement/TransationsDetails"));
const TransactionsEdit = lazy(() => import("./pages/ClubManagement/TransactionsEdit"));
const ChartOfAccountsDashboard = lazy(() => import("./pages/ClubManagement/ChartOfAccountsDashboard"));
const ChartOfAccountDetails = lazy(() => import("./pages/ClubManagement/ChartOfAccountDetails"));
const OpeningBalance = lazy(() => import("./pages/ClubManagement/OpeningBalance"));

// ─── Tax & Configuration ──────────────────────────────────────────────────────
const TaxSetup = lazy(() => import("./pages/ClubManagement/TaxSetup"));
const TaxSetupTabView = lazy(() => import("./pages/ClubManagement/TaxSetupTabView"));
const TaxSetupMaster = lazy(() => import("./pages/ClubManagement/TaxSetupMaster"));
const TaxRateSetupPage = lazy(() => import("./pages/ClubManagement/TaxRateSetupPage"));
const DefaultTaxPreferencesPage = lazy(() => import("./pages/ClubManagement/DefaultTaxPreferencesPage"));
const SectionMaster = lazy(() => import("./pages/ClubManagement/SectionMaster"));
const SalesPersonMaster = lazy(() => import("./pages/ClubManagement/SalesPersonMaster"));
const PaymentTermsMaster = lazy(() => import("./pages/ClubManagement/PaymentTermsMaster"));
const OrganisationMaster = lazy(() => import("./pages/ClubManagement/OrganisationMaster"));
const ChargeSetupDashboard = lazy(() => import("./pages/ClubManagement/ChargeSetupDashboard"));
const ChargeSetupAdd = lazy(() => import("./pages/ClubManagement/ChargeSetupAdd"));
const ChargeSetupDetails = lazy(() => import("./pages/ClubManagement/ChargeSetupDetails"));
const BillCyclesDashboard = lazy(() => import("./pages/ClubManagement/BillCyclesDashboard"));
const BillCyclesAdd = lazy(() => import("./pages/ClubManagement/BillCyclesAdd"));
const BillCyclesDetails = lazy(() => import("./pages/ClubManagement/BillCyclesDetails"));
const BudgetDashboard = lazy(() => import("./pages/ClubManagement/BudgetDashboard").then(m => ({ default: m.BudgetDashboard })));
const BudgetAddNew = lazy(() => import("./pages/ClubManagement/BudgetAddNew"));
const BudgetEdit = lazy(() => import("./pages/ClubManagement/BudgetEdit"));
const BudgetDetails = lazy(() => import("./pages/ClubManagement/BudgetDetails"));

// ─── Reports: Business Overview ───────────────────────────────────────────────
const BalanceSheetReport = lazy(() => import("./pages/ClubManagement/BalanceSheetReport"));
const BalanceSheetDetails = lazy(() => import("./pages/ClubManagement/BalanceSheetDetails").then(m => ({ default: m.BalanceSheetDetails })));
const ProfitAndLossReport = lazy(() => import("./pages/ClubManagement/ProfitAndLossReport"));
const ProfitAndLossDetails = lazy(() => import("./pages/ClubManagement/ProfitAndLossDetails").then(m => ({ default: m.ProfitAndLossDetails })));
const CashFlowStatementReport = lazy(() => import("./pages/ClubManagement/CashFlowStatementReport"));
const CashFlowDetails = lazy(() => import("./pages/ClubManagement/CashFlowDetails").then(m => ({ default: m.CashFlowDetails })));
const BusinessPerformanceRatioReport = lazy(() => import("./pages/ClubManagement/BusinessPerformanceRatioReport").then(m => ({ default: m.BusinessPerformanceRatioReport })));

// ─── Reports: Account ─────────────────────────────────────────────────────────
const TrialBalance = lazy(() => import("./pages/ClubManagement/TrialBalance"));
const TrialBalanceDetails = lazy(() => import("./pages/ClubManagement/TrialBalanceDetails").then(m => ({ default: m.TrialBalanceDetails })));
const GeneralLedger = lazy(() => import("./pages/ClubManagement/GeneralLedger"));
const DetailedGeneralLedger = lazy(() => import("./pages/ClubManagement/DetailedGeneralLedger"));
const DayBook = lazy(() => import("./pages/ClubManagement/DayBook"));
const JournalReport = lazy(() => import("./pages/ClubManagement/JournalReport"));
const AccountTypeSummaryReport = lazy(() => import("./pages/ClubManagement/AccountTypeSummaryReport"));
const AccountTypeSummaryDetailReport = lazy(() => import("./pages/ClubManagement/AccountTypeSummaryDetailReport"));
const AccountTypeTransactionsReport = lazy(() => import("./pages/ClubManagement/AccountTypeTransactionsReport"));
const AccountTypeTransactionsDetailPage = lazy(() => import("./pages/ClubManagement/AccountTypeTransactionsDetailPage"));
const AccountTransactionsReport = lazy(() => import("./pages/ClubManagement/AccountTransactionsReport"));
const AccountTransactionsDetailPage = lazy(() => import("./pages/ClubManagement/AccountTransactionsDetailPage"));

// ─── Reports: Sales ──────────────────────────────────────────────────────────
const SalesByCustomerReport = lazy(() => import("./pages/ClubManagement/SalesByCustomerReport"));
const DetailsSaleCustomerReport = lazy(() => import("./pages/ClubManagement/DetailsSaleCustomerReport"));
const SalesByItemReport = lazy(() => import("./pages/ClubManagement/SalesByItemReport"));
const DetailsSalesByItemReport = lazy(() => import("./pages/ClubManagement/DetailsSalesByItemReport"));
const SalesBySalesPersonReport = lazy(() => import("./pages/ClubManagement/SalesBySalesPersonReport"));
const SalesSummaryReport = lazy(() => import("./pages/ClubManagement/SalesSummaryReport"));
const DebtorsCreditorsReport = lazy(() => import("./pages/ClubManagement/DebitorsCreditorsReport"));

// ─── Reports: Receivables ─────────────────────────────────────────────────────
const ARAgingSummaryReport = lazy(() => import("./pages/ClubManagement/ARAgingSummaryReport"));
const ARAgingDetailsReport = lazy(() => import("./pages/ClubManagement/ARAgingDetailsReport"));
const InvoiceDetailsReport = lazy(() => import("./pages/ClubManagement/InvoiceDetailsReport"));
const RetainerInvoiceDetailsReport = lazy(() => import("./pages/ClubManagement/RetainerInvoiceDetailsReport"));
const SalesOrderDetailsReport = lazy(() => import("./pages/ClubManagement/SalesOrderDetailsReport"));
const DeliveryChallanDetailsReport = lazy(() => import("./pages/ClubManagement/DeliveryChallanDetailsReport"));
const QuoteDetailsReport = lazy(() => import("./pages/ClubManagement/QuoteDetailsReport"));
const CustomerBalanceSummaryReport = lazy(() => import("./pages/ClubManagement/CustomerBalanceSummaryReport"));
const ReceivableSummaryReport = lazy(() => import("./pages/ClubManagement/ReceivableSummaryReport"));
const ReceivableDetailsReport = lazy(() => import("./pages/ClubManagement/ReceivableDetailsReport"));

// ─── Reports: Payments Received ───────────────────────────────────────────────
const PaymentsRecievedReport = lazy(() => import("./pages/ClubManagement/PaymentsRecievedReport"));
const TimeToGetPaidReport = lazy(() => import("./pages/ClubManagement/TimeToGetPaidReport"));
const CreditNoteDetailsReport = lazy(() => import("./pages/ClubManagement/CreditNoteDetailsReport"));
const RefundHistoryReport = lazy(() => import("./pages/ClubManagement/RefundHistoryReport"));
const RecurringInvoiceDetailsReport = lazy(() => import("./pages/ClubManagement/RecurringInvoiceDetailsReport"));

// ─── Reports: Payable ─────────────────────────────────────────────────────────
const VendorBalanceSummaryReport = lazy(() => import("./pages/ClubManagement/VendorBalanceSummaryReport"));
const APAgingSummaryReport = lazy(() => import("./pages/ClubManagement/APAgingSummaryReport"));
const APAgingDetailsReport = lazy(() => import("./pages/Accounting/APAgingDetailsReport"));
const BillDetailsReport = lazy(() => import("./pages/ClubManagement/BillDetailsReport"));
const VendorCreditsDetailsReport = lazy(() => import("./pages/ClubManagement/VendorCreditsDetailsReport"));
const PaymentsMadeReport = lazy(() => import("./pages/Accounting/PaymentsMadeReport"));
const PurchaseOrderDetailsReport = lazy(() => import("./pages/Accounting/PurchaseOrderDetailsReport"));
const PurchaseOrdersByVendorReport = lazy(() => import("./pages/Accounting/PurchaseOrdersByVendorReport"));
const PayableSummaryReport = lazy(() => import("./pages/Accounting/PayableSummaryReport"));
const PayableDetailsReport = lazy(() => import("./pages/Accounting/PayableDetailsReport"));
const PayableRefundHistoryReport = lazy(() => import("./pages/Accounting/PayableRefundHistoryReport"));

// ─── Reports: Purchases & Expenses ───────────────────────────────────────────
const ExpenseDetailsReport = lazy(() => import("./pages/Accounting/ExpenseDetailsReport"));
const ExpenseSummaryByCategoryReport = lazy(() => import("./pages/Accounting/ExpenseSummaryByCategoryReport"));
const ExpensesByCustomerReport = lazy(() => import("./pages/Accounting/ExpensesByCustomerReport"));
const ExpensesByEmployeeReport = lazy(() => import("./pages/Accounting/ExpensesByEmployeeReport"));
const ExpensesByProjectReport = lazy(() => import("./pages/Accounting/ExpensesByProjectReport"));
const PurchasesByItemReport = lazy(() => import("./pages/Accounting/PurchasesByItemReport"));
const BillableExpenseDetails = lazy(() => import("./pages/Accounting/BillableExpenseDetails"));

// ─── Reports: Tax & GST ───────────────────────────────────────────────────────
const TaxSummaryReport = lazy(() => import("./pages/ClubManagement/TaxSummaryReport"));
const TaxSummaryDetails = lazy(() => import("./pages/ClubManagement/TaxSummaryDetails").then(m => ({ default: m.TaxSummaryDetails })));
const TDSSummaryReport = lazy(() => import("./pages/ClubManagement/TDSSummaryReport"));
const TDSReceivablesSummaryReport = lazy(() => import("./pages/ClubManagement/TDSReceivablesSummaryReport"));
const TDSReceivablesSummaryDetails = lazy(() => import("./pages/ClubManagement/TDSReceivablesSummaryDetails"));
const GstPayableReport = lazy(() => import("./pages/ClubManagement/GstPayableReport"));
const GSTPayableDetails = lazy(() => import("./pages/ClubManagement/GSTPayableDetails").then(m => ({ default: m.GSTPayableDetails })));
const GstReceivableReport = lazy(() => import("./pages/ClubManagement/GSTReceivableReport"));
const GSTReceivableDetails = lazy(() => import("./pages/ClubManagement/GSTReceivableDetails").then(m => ({ default: m.GSTReceivableDetails })));
const GSTR7Report = lazy(() => import("./pages/ClubManagement/GSTR-7Report"));
const GSTR3BSummary = lazy(() => import("./pages/ClubManagement/GSTR-3BSummary"));
const GSTR3BSummaryDetails = lazy(() => import("./pages/ClubManagement/GSTR3BSummaryDetails"));
const GSTR9Summary = lazy(() => import("./pages/ClubManagement/Gstr9summary"));
const SummaryOfInwardSupplies = lazy(() => import("./pages/ClubManagement/SummaryOfInwardSupplies"));
const SummaryOfOutwardSuppliesGSTR1 = lazy(() => import("./pages/ClubManagement/SummaryOfOutwardSuppliesGSTR1"));
const InvoiceFurnishingFacilityIFF = lazy(() => import("./pages/ClubManagement/InvoiceFurnishingFacilityIFF"));
const PMT06SelfAssessmentBasis = lazy(() => import("./pages/ClubManagement/PMT06SelfAssessmentBasis"));
const SelfInvoiceSummary = lazy(() => import("./pages/ClubManagement/SelfInvoiceSummary"));
const TCSSummaryForm27EQ = lazy(() => import("./pages/ClubManagement/TCSSummaryForm27EQ"));

// ─── Reports: Other ──────────────────────────────────────────────────────────
const FixedAssetReport = lazy(() => import("./pages/ClubManagement/FixedAssetReport"));
const SystemMails = lazy(() => import("./pages/ClubManagement/SystemMails"));
const ActivityLogsAuditTrail = lazy(() => import("./pages/ClubManagement/ActivityLogsAuditTrail"));
const ExceptionReport = lazy(() => import("./pages/ClubManagement/ExceptionReport"));
const PortalActivities = lazy(() => import("./pages/ClubManagement/PortalActivities"));
const CustomerReviews = lazy(() => import("./pages/ClubManagement/CustomerReviews"));
const APIUsage = lazy(() => import("./pages/ClubManagement/APIUsage"));
const TimesheetDetails = lazy(() => import("./pages/Accounting/TimesheetDetails"));
const TimesheetProfitabilitySummary = lazy(() => import("./pages/Accounting/TimesheetProfitabilitySummary"));
const ProjectSummary = lazy(() => import("./pages/Accounting/ProjectSummary"));
const ProjectDetails = lazy(() => import("./pages/Accounting/ProjectDetails"));
const ProjectsCostSummary = lazy(() => import("./pages/Accounting/ProjectsCostSummary"));
const ProjectsRevenueSummary = lazy(() => import("./pages/Accounting/ProjectsRevenueSummary"));
const ProjectsPerformanceSummary = lazy(() => import("./pages/Accounting/ProjectsPerformanceSummary"));

const queryClient = new QueryClient();

function AppContent() {
  const [, setBaseUrl] = useState(localStorage.getItem("baseUrl") || "");
  const [, setToken] = useState(localStorage.getItem("token") || "");

  const spinner = (
    <div className="flex h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#c72030] border-t-transparent" />
    </div>
  );

  return (
    <Suspense fallback={spinner}>
      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={
            isAuthenticated() ? (
              <Navigate to="/accounting/items" replace />
            ) : (
              <LoginPageWrapper setBaseUrl={setBaseUrl} setToken={setToken} />
            )
          }
        />

        {/* All accounting routes inside Layout + ProtectedRoute */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout><div /></Layout>
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/accounting/items" replace />} />

          {/* Items */}
          <Route path="/accounting/items" element={<ItemsDashboard />} />
          <Route path="/accounting/items/add" element={<ItemsAdd />} />
          <Route path="/accounting/items/details/:id" element={<ItemsDetails />} />
          <Route path="/accounting/items/edit/:id" element={<ItemsEdit />} />

          {/* Customers */}
          <Route path="/accounting/customers" element={<CustomersDashboard />} />
          <Route path="/accounting/customers/add" element={<CustomersAdd />} />
          <Route path="/accounting/customers/edit/:id" element={<CustomersEdit />} />
          <Route path="/accounting/customers/details/:id" element={<CustomersDetails />} />

          {/* Invoices */}
          <Route path="/accounting/invoices/list" element={<InvoiceDashboardAccounting />} />
          <Route path="/accounting/invoices/add" element={<InvoiceAdd />} />
          <Route path="/accounting/invoices/edit/:id" element={<EditInvoicePage />} />
          <Route path="/accounting/dashboard/invoices/:id" element={<InvoiceDashboardDetailsPage />} />
          <Route path="/accounting/retainer-invoices" element={<RetainerInvoicesDashboard />} />
          <Route path="/accounting/retainer-invoices/new" element={<CreateRetainerInvoicePage />} />
          <Route path="/accounting/retainer-invoices/import" element={<ImportRetainerInvoicesPage />} />
          <Route path="/accounting/asset-setup/approval-matrix" element={<InvoiceApprovalsPage />} />
          <Route path="/accounting/invoice-approvals/add" element={<AddInvoiceApprovalsPage />} />
          <Route path="/accounting/invoice-approvals/edit/:id" element={<EditInvoiceApprovalsPage />} />

          {/* Recurring Invoices */}
          <Route path="/accounting/recurring-invoices" element={<RecurringInvoicesListPage />} />
          <Route path="/accounting/recurring-invoices/create" element={<RecurringInvoicesCreatePage />} />
          <Route path="/accounting/recurring-invoices/edit/:id" element={<EditRecurringInvoicePage />} />
          <Route path="/accounting/recurring-invoices/details/:id" element={<RecurringInvoiceDetailsPage />} />

          {/* Quotes */}
          <Route path="/accounting/quotes" element={<QuotesDashboard />} />
          <Route path="/accounting/quotes/add" element={<QuotesAdd />} />
          <Route path="/accounting/quotes/edit/:id" element={<QuotesEdit />} />
          <Route path="/accounting/quotes/details/:id" element={<QuotesDetails />} />

          {/* Sales Orders */}
          <Route path="/accounting/sales-order" element={<SalesOrderListPage />} />
          <Route path="/accounting/sales-order/create" element={<SalesOrderCreatePage />} />
          <Route path="/accounting/sales-order/:id" element={<SalesOrderDetailPage />} />
          <Route path="/accounting/sales-order/edit/:id" element={<EditSalesOrderPage />} />

          {/* Delivery Challans */}
          <Route path="/accounting/delivery-challans" element={<DeliveryChallansDashboard />} />
          <Route path="/accounting/delivery-challans/add" element={<DeliveryChallansAdd />} />

          {/* Payments Received */}
          <Route path="/accounting/payments-received" element={<PaymentsReceivedListPage />} />
          <Route path="/accounting/payments-received/create" element={<RecordPaymentPage />} />
          <Route path="/accounting/payments-received/edit/:id" element={<EditPaymentReceivedPage />} />
          <Route path="/accounting/payments-received/:id" element={<PaymentReceivedDetailsPage />} />

          {/* Credit Notes */}
          <Route path="/accounting/credit-note" element={<CreditNoteListPage />} />
          <Route path="/accounting/credit-note/add" element={<CreditNoteAddPage />} />
          <Route path="/accounting/credit-note/:id" element={<CreditNoteDetailPage />} />
          <Route path="/accounting/credit-note/edit/:id" element={<CreditNoteEditPage />} />

          {/* Payment Links */}
          <Route path="/accounting/payment-links" element={<PaymentLinksDashboard />} />

          {/* Vendor */}
          <Route path="/accounting/vendor" element={<VendorPage />} />
          <Route path="/accounting/vendor/add" element={<AddVendorPage />} />
          <Route path="/accounting/vendor/view/:id" element={<DetailsVendorPage />} />
          <Route path="/accounting/vendor/edit/:id" element={<EditVendorPage />} />

          {/* Purchase Orders */}
          <Route path="/accounting/purchase-order" element={<PurchaseOrderListPage />} />
          <Route path="/accounting/purchase-order/create" element={<PurchaseOrderCreatePage />} />
          <Route path="/accounting/purchase-order/:id" element={<PurchaseOrderDetailPage />} />
          <Route path="/accounting/purchase-order/edit/:id" element={<PurchaseOrderEditPage />} />

          {/* Bills */}
          <Route path="/accounting/bills" element={<BillListPage />} />
          <Route path="/accounting/bills/create" element={<BillCreatePage />} />
          <Route path="/accounting/bills/:id" element={<BillDetailPage />} />
          <Route path="/accounting/bills/edit/:id" element={<BillEdit />} />

          {/* Recurring Bills */}
          <Route path="/accounting/recurring-bills" element={<RecurringBillsDashboard />} />
          <Route path="/accounting/recurring-bills/create" element={<RecurringBillCreatePage />} />
          <Route path="/accounting/recurring-bills/details/:id" element={<RecurringBillDetails />} />
          <Route path="/accounting/recurring-bills/edit/:id" element={<RecurringBillEdit />} />

          {/* Expenses */}
          <Route path="/accounting/expense" element={<ExpenseListPage />} />
          <Route path="/accounting/expense/create" element={<ExpenseCreatePage />} />
          <Route path="/accounting/expense/:id" element={<ExpenseDetailPage />} />
          <Route path="/accounting/expense/edit/:id" element={<ExpenseEditPage />} />

          {/* Recurring Expenses */}
          <Route path="/accounting/recurring-expenses" element={<RecurringExpensesListPage />} />
          <Route path="/accounting/recurring-expenses/create" element={<NewRecurringExpensePage />} />
          <Route path="/accounting/recurring-expenses/:id" element={<RecurringExpenseDetailPage />} />

          {/* Payments Made */}
          <Route path="/accounting/payments-made" element={<PaymentsMadePage />} />
          <Route path="/accounting/payments-made/create" element={<CreatePaymentPage />} />
          <Route path="/accounting/payments-made/:id" element={<PaymentMadeDetailsPage />} />

          {/* Vendor Credits */}
          <Route path="/accounting/vendor-credits" element={<VendorCreditsListPage />} />
          <Route path="/accounting/vendor-credits/add" element={<VendorCreditsAdd />} />
          <Route path="/accounting/vendor-credits/details/:id" element={<VendorCreditDetails />} />
          <Route path="/accounting/vendor-credits/edit/:id" element={<VendorCreditsEdit />} />

          {/* Manual Journal */}
          <Route path="/accounting/manual-journal" element={<ManualJournalDashboard />} />
          <Route path="/accounting/manual-journal/add" element={<ManualJournalAdd />} />
          <Route path="/accounting/manual-journal/details/:id" element={<ManualJournalDetails />} />
          <Route path="/accounting/manual-journal/edit/:id" element={<ManualJournalEdit />} />

          {/* Recurring Journal */}
          <Route path="/accounting/recurring-journal" element={<RecurringJournalDashboard />} />
          <Route path="/accounting/recurring-journal/add" element={<RecurringJournalAdd />} />
          <Route path="/accounting/recurring-journal/details" element={<RecurringJournalDetails />} />

          {/* Transactions */}
          <Route path="/accounting/transactions" element={<TransactionsDashboard />} />
          <Route path="/accounting/transactions/add" element={<TransactionsAdd />} />
          <Route path="/accounting/transactions/details/:id" element={<TransactionsDetails />} />
          <Route path="/accounting/transactions/Edit/:id" element={<TransactionsEdit />} />

          {/* Chart of Accounts */}
          <Route path="/accounting/chart-journal" element={<ChartOfAccountsDashboard />} />
          <Route path="/accounting/chart-journal/details/:id" element={<ChartOfAccountDetails />} />

          {/* Opening Balance */}
          <Route path="/accounting/opening-balance" element={<OpeningBalance />} />

          {/* Tax Setup */}
          <Route path="/accounting/tax-setup" element={<TaxSetup />} />
          <Route path="/accounting/tax-setup-tab" element={<TaxSetupTabView />} />
          <Route path="/accounting/tax-setup-master" element={<TaxSetupMaster />} />
          <Route path="/accounting/tax-rates-setup" element={<TaxRateSetupPage />} />
          <Route path="/accounting/default-tax-preferences" element={<DefaultTaxPreferencesPage />} />
          <Route path="/accounting/section" element={<SectionMaster />} />

          {/* Configuration */}
          <Route path="/accounting/sales-person" element={<SalesPersonMaster />} />
          <Route path="/accounting/payment-terms" element={<PaymentTermsMaster />} />
          <Route path="/accounting/organisation" element={<OrganisationMaster />} />

          {/* Charge Setup */}
          <Route path="/accounting/charge-setup" element={<ChargeSetupDashboard />} />
          <Route path="/accounting/charge-setup/add" element={<ChargeSetupAdd />} />
          <Route path="/accounting/charge-setup/details/:id" element={<ChargeSetupDetails />} />

          {/* Bill Cycles */}
          <Route path="/accounting/bill-cycles" element={<BillCyclesDashboard />} />
          <Route path="/accounting/bill-cycles/add" element={<BillCyclesAdd />} />
          <Route path="/accounting/bill-cycles/details/:id" element={<BillCyclesDetails />} />

          {/* Budget */}
          <Route path="/accounting/Budget" element={<BudgetDashboard />} />
          <Route path="/accounting/Budget/add/new" element={<BudgetAddNew />} />
          <Route path="/accounting/Budget/Edit" element={<BudgetEdit />} />
          <Route path="/accounting/Budget/details" element={<BudgetDetails />} />

          {/* Reports: Business Overview */}
          <Route path="/accounting/reports/balance-sheet" element={<BalanceSheetReport />} />
          <Route path="/accounting/reports/balance-sheet/details/:id" element={<BalanceSheetDetails />} />
          <Route path="/accounting/reports/profit-and-loss" element={<ProfitAndLossReport />} />
          <Route path="/accounting/reports/profit-and-loss/details/:id" element={<ProfitAndLossDetails />} />
          <Route path="/accounting/reports/cash-flow-statement" element={<CashFlowStatementReport />} />
          <Route path="/accounting/reports/cash-flow-statement/details/:id" element={<CashFlowDetails />} />
          <Route path="/accounting/reports/business-performance" element={<BusinessPerformanceRatioReport />} />

          {/* Reports: Account */}
          <Route path="/accounting/reports/trial-balance" element={<TrialBalance />} />
          <Route path="/accounting/reports/trial-balance/details/:id" element={<TrialBalanceDetails />} />
          <Route path="/accounting/reports/general-ledger" element={<GeneralLedger />} />
          <Route path="/accounting/reports/detailed-general-ledger" element={<DetailedGeneralLedger />} />
          <Route path="/accounting/reports/day-book" element={<DayBook />} />
          <Route path="/accounting/reports/journal-report" element={<JournalReport />} />
          <Route path="/accounting/reports/account-type-summary" element={<AccountTypeSummaryReport />} />
          <Route path="/accounting/reports/account-type-summary/details/:accountName" element={<AccountTypeSummaryDetailReport />} />
          <Route path="/accounting/reports/account-type-transactions" element={<AccountTypeTransactionsReport />} />
          <Route path="/accounting/reports/account-type-transactions/details" element={<AccountTypeTransactionsDetailPage />} />
          <Route path="/accounting/reports/account-transactions" element={<AccountTransactionsReport />} />
          <Route path="/accounting/reports/account-transactions/details" element={<AccountTransactionsDetailPage />} />

          {/* Reports: Sales */}
          <Route path="/accounting/reports/sales-by-customer" element={<SalesByCustomerReport />} />
          <Route path="/accounting/reports/sales-by-customer/details/:customerName" element={<DetailsSaleCustomerReport />} />
          <Route path="/accounting/reports/sales-by-item" element={<SalesByItemReport />} />
          <Route path="/accounting/reports/sales-by-item/details/:itemName" element={<DetailsSalesByItemReport />} />
          <Route path="/accounting/reports/sales-by-sales-person" element={<SalesBySalesPersonReport />} />
          <Route path="/accounting/reports/sales-summary" element={<SalesSummaryReport />} />
          <Route path="/accounting/reports/debtors-creditors" element={<DebtorsCreditorsReport />} />

          {/* Reports: Receivables */}
          <Route path="/accounting/reports/ar-aging-summary" element={<ARAgingSummaryReport />} />
          <Route path="/accounting/reports/ar-aging-details" element={<ARAgingDetailsReport />} />
          <Route path="/accounting/reports/invoice-details" element={<InvoiceDetailsReport />} />
          <Route path="/accounting/reports/retainer-invoice-details" element={<RetainerInvoiceDetailsReport />} />
          <Route path="/accounting/reports/sales-order-details" element={<SalesOrderDetailsReport />} />
          <Route path="/accounting/reports/delivery-challan-details" element={<DeliveryChallanDetailsReport />} />
          <Route path="/accounting/reports/quote-details" element={<QuoteDetailsReport />} />
          <Route path="/accounting/reports/customer-balance-summary" element={<CustomerBalanceSummaryReport />} />
          <Route path="/accounting/reports/receivable-summary" element={<ReceivableSummaryReport />} />
          <Route path="/accounting/reports/receivable-details" element={<ReceivableDetailsReport />} />

          {/* Reports: Payments Received */}
          <Route path="/accounting/reports/payments-recieved" element={<PaymentsRecievedReport />} />
          <Route path="/accounting/reports/time-to-get-paid" element={<TimeToGetPaidReport />} />
          <Route path="/accounting/reports/credit-note-details" element={<CreditNoteDetailsReport />} />
          <Route path="/accounting/reports/refund-history" element={<RefundHistoryReport />} />
          <Route path="/accounting/reports/recurring-invoice-details" element={<RecurringInvoiceDetailsReport />} />

          {/* Reports: Payable */}
          <Route path="/accounting/reports/vendor-balance-summary" element={<VendorBalanceSummaryReport />} />
          <Route path="/accounting/reports/ap-aging-summary" element={<APAgingSummaryReport />} />
          <Route path="/accounting/reports/ap-aging-details" element={<APAgingDetailsReport />} />
          <Route path="/accounting/reports/bill-details" element={<BillDetailsReport />} />
          <Route path="/accounting/reports/vendor-credits-details" element={<VendorCreditsDetailsReport />} />
          <Route path="/accounting/reports/payments-made" element={<PaymentsMadeReport />} />
          <Route path="/accounting/reports/purchase-order-details" element={<PurchaseOrderDetailsReport />} />
          <Route path="/accounting/reports/purchase-orders-by-vendor" element={<PurchaseOrdersByVendorReport />} />
          <Route path="/accounting/reports/payable-summary" element={<PayableSummaryReport />} />
          <Route path="/accounting/reports/payable-details" element={<PayableDetailsReport />} />
          <Route path="/accounting/reports/payable-refund-history" element={<PayableRefundHistoryReport />} />

          {/* Reports: Purchases & Expenses */}
          <Route path="/accounting/purchases-and-expenses/purchase-order-details" element={<PurchaseOrderDetailsReport />} />
          <Route path="/accounting/purchases-and-expenses/expense-details" element={<ExpenseDetailsReport />} />
          <Route path="/accounting/purchases-and-expenses/expense-summary-by-category" element={<ExpenseSummaryByCategoryReport />} />
          <Route path="/accounting/purchases-and-expenses/expenses-by-customer" element={<ExpensesByCustomerReport />} />
          <Route path="/accounting/purchases-and-expenses/expenses-by-project" element={<ExpensesByProjectReport />} />
          <Route path="/accounting/purchases-and-expenses/expenses-by-employee" element={<ExpensesByEmployeeReport />} />
          <Route path="/accounting/purchases-and-expenses/purchases-by-vendor" element={<PurchaseOrdersByVendorReport />} />
          <Route path="/accounting/purchases-and-expenses/purchases-by-item" element={<PurchasesByItemReport />} />
          <Route path="/accounting/purchases-and-expenses/billable-expense-details" element={<BillableExpenseDetails />} />
          <Route path="/accounting/reports/expense-details" element={<ExpenseDetailsReport />} />
          <Route path="/accounting/reports/expense-summary-by-category" element={<ExpenseSummaryByCategoryReport />} />
          <Route path="/accounting/reports/expenses-by-employee" element={<ExpensesByEmployeeReport />} />
          <Route path="/accounting/reports/expenses-by-project" element={<ExpensesByProjectReport />} />
          <Route path="/accounting/reports/billable-expense-details" element={<BillableExpenseDetails />} />

          {/* Reports: Tax & GST */}
          <Route path="/accounting/reports/tax-summary" element={<TaxSummaryReport />} />
          <Route path="/accounting/reports/tax-summary/details/:id" element={<TaxSummaryDetails />} />
          <Route path="/accounting/reports/tds-summary" element={<TDSSummaryReport />} />
          <Route path="/accounting/reports/tds-receivables-summary" element={<TDSReceivablesSummaryReport />} />
          <Route path="/accounting/reports/tds-receivables-summary/details/:sectionCode" element={<TDSReceivablesSummaryDetails />} />
          <Route path="/accounting/reports/gst-payable" element={<GstPayableReport />} />
          <Route path="/accounting/reports/gst-payable/details/:id" element={<GSTPayableDetails />} />
          <Route path="/accounting/reports/gst-receivable" element={<GstReceivableReport />} />
          <Route path="/accounting/reports/gst-receivable/details/:id" element={<GSTReceivableDetails />} />
          <Route path="/accounting/reports/gstr-7" element={<GSTR7Report />} />
          <Route path="/accounting/reports/gstr-3b-summary" element={<GSTR3BSummary />} />
          <Route path="/accounting/reports/gstr-3b-summary/details" element={<GSTR3BSummaryDetails />} />
          <Route path="/accounting/reports/gstr-9" element={<GSTR9Summary />} />
          <Route path="/accounting/reports/summary-of-inward-supplies" element={<SummaryOfInwardSupplies />} />
          <Route path="/accounting/reports/summary-of-outward-supplies-gstr-1" element={<SummaryOfOutwardSuppliesGSTR1 />} />
          <Route path="/accounting/reports/invoice-furnishing-facility-iff" element={<InvoiceFurnishingFacilityIFF />} />
          <Route path="/accounting/reports/pmt-06-self-assessment-basis" element={<PMT06SelfAssessmentBasis />} />
          <Route path="/accounting/reports/self-invoice-summary" element={<SelfInvoiceSummary />} />
          <Route path="/accounting/reports/tcs-summary-form-27eq" element={<TCSSummaryForm27EQ />} />

          {/* Reports: Other */}
          <Route path="/accounting/reports/fixed-asset" element={<FixedAssetReport />} />
          <Route path="/accounting/reports/fixed-asset-register" element={<FixedAssetReport />} />
          <Route path="/accounting/reports/system-mails" element={<SystemMails />} />
          <Route path="/accounting/reports/activity" element={<ActivityLogsAuditTrail />} />
          <Route path="/accounting/reports/activity-logs-audit-trail" element={<ActivityLogsAuditTrail />} />
          <Route path="/accounting/reports/exception-report" element={<ExceptionReport />} />
          <Route path="/accounting/reports/portal-activities" element={<PortalActivities />} />
          <Route path="/accounting/reports/customer-reviews" element={<CustomerReviews />} />
          <Route path="/accounting/reports/api-usage" element={<APIUsage />} />
          <Route path="/accounting/reports/name-of-project" element={<ProjectSummary />} />
          <Route path="/accounting/reports/project-summary" element={<ProjectSummary />} />
          <Route path="/accounting/reports/project-details" element={<ProjectDetails />} />
          <Route path="/accounting/reports/projects-cost-summary" element={<ProjectsCostSummary />} />
          <Route path="/accounting/reports/projects-revenue-summary" element={<ProjectsRevenueSummary />} />
          <Route path="/accounting/reports/projects-performance-summary" element={<ProjectsPerformanceSummary />} />
          <Route path="/accounting/reports/timesheet" element={<TimesheetDetails />} />
          <Route path="/accounting/reports/timesheet-details" element={<TimesheetDetails />} />
          <Route path="/accounting/reports/timesheet-profitability-summary" element={<TimesheetProfitabilitySummary />} />
        </Route>

        <Route path="*" element={<Navigate to="/accounting/items" replace />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <EnhancedSelectProvider>
          <LayoutProvider>
              <PermissionsProvider>
                <NotificationProvider>
                  <ActionLayoutProvider>
                    <>
                      <AppContent />
                      <Toaster />
                      <SonnerToaster />
                    </>
                  </ActionLayoutProvider>
                </NotificationProvider>
              </PermissionsProvider>
          </LayoutProvider>
        </EnhancedSelectProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
