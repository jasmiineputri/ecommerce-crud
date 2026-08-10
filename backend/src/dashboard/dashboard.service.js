"use strict";
// src/dashboard/dashboard.service.ts
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
var common_1 = require("@nestjs/common");
var DashboardService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var DashboardService = _classThis = /** @class */ (function () {
        // 1. Perbarui constructor untuk meng-inject StoresService
        function DashboardService_1(prisma, 
        // Asumsi StoresService dibutuhkan untuk fungsi dashboard seller lain
        storesService) {
            this.prisma = prisma;
            this.storesService = storesService;
        }
        // =================================================================
        // === FUNGSI BARU: HAPUS AKUN PENJUAL (SELLER) ===
        // =================================================================
        DashboardService_1.prototype.deleteSellerAccount = function (sellerId) {
            return __awaiter(this, void 0, void 0, function () {
                var user, error_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findUnique({
                                where: { id: sellerId },
                                select: { id: true, role: true }
                            })];
                        case 1:
                            user = _a.sent();
                            if (!user || user.role !== 'SELLER') {
                                throw new common_1.NotFoundException('Akun pengguna tidak ditemukan atau bukan penjual.');
                            }
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 5, , 6]);
                            // ⚠️ PERBAIKAN: Kolom 'sellerId' sudah dihapus dari tabel 'Product'.
                            // Kita tidak bisa lagi menghapus product dengan Product.sellerId.
                            // Sekarang, kita hapus Toko ('Store') milik Seller tersebut.
                            // (Asumsi: 'onDelete: Cascade' di model Store sudah diatur untuk menghapus Product)
                            return [4 /*yield*/, this.prisma.store.deleteMany({
                                    where: { sellerId: sellerId },
                                })];
                        case 3:
                            // ⚠️ PERBAIKAN: Kolom 'sellerId' sudah dihapus dari tabel 'Product'.
                            // Kita tidak bisa lagi menghapus product dengan Product.sellerId.
                            // Sekarang, kita hapus Toko ('Store') milik Seller tersebut.
                            // (Asumsi: 'onDelete: Cascade' di model Store sudah diatur untuk menghapus Product)
                            _a.sent();
                            // Baris ini yang sebelumnya error sudah diganti logikanya.
                            // Hapus entitas User itu sendiri (yang memiliki role 'SELLER')
                            return [4 /*yield*/, this.prisma.user.delete({
                                    where: { id: sellerId },
                                })];
                        case 4:
                            // Baris ini yang sebelumnya error sudah diganti logikanya.
                            // Hapus entitas User itu sendiri (yang memiliki role 'SELLER')
                            _a.sent();
                            return [3 /*break*/, 6];
                        case 5:
                            error_1 = _a.sent();
                            console.error("DEBUG HAPUS AKUN - ERROR PRISMA:", error_1);
                            throw new Error("Penghapusan gagal karena keterkaitan data lainnya.");
                        case 6: return [2 /*return*/];
                    }
                });
            });
        };
        // =================================================================
        // === FUNGSI LAMA: GET ADMIN DASHBOARD STATS ===
        // =================================================================
        DashboardService_1.prototype.getAdminDashboardStats = function () {
            return __awaiter(this, void 0, void 0, function () {
                var orderMetrics, statusBreakdown, topSelling, lowStockAlerts, last7Days, last30Days, dailyOrders, dailyTrendMap, i, d, dateKey, dailyTrend, weeklyTrendMap, i, weekStart, weekKey, weeklyOrders, weeklyTrend, monthlyTrendMap, i, d, monthKey, last12Months, monthlyOrders, monthlyTrend;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.order.aggregate({
                                _sum: { total: true },
                                _count: { id: true },
                                where: { status: { not: 'CANCELLED' } },
                            })];
                        case 1:
                            orderMetrics = _a.sent();
                            return [4 /*yield*/, this.prisma.order.groupBy({
                                    by: ['status'],
                                    _count: { id: true },
                                })];
                        case 2:
                            statusBreakdown = _a.sent();
                            return [4 /*yield*/, this.prisma.orderItem.groupBy({
                                    by: ['productId'],
                                    _sum: { quantity: true },
                                    where: {
                                        order: {
                                            status: { not: 'CANCELLED' }
                                        }
                                    },
                                    orderBy: { _sum: { quantity: 'desc' } },
                                    take: 5,
                                })];
                        case 3:
                            topSelling = _a.sent();
                            return [4 /*yield*/, this.prisma.product.findMany({
                                    where: { stock: { lt: 10 } },
                                    // Tidak perlu include seller lagi karena data produk tidak ada sellerId
                                    select: { id: true, name: true, stock: true },
                                })];
                        case 4:
                            lowStockAlerts = _a.sent();
                            last7Days = new Date();
                            last7Days.setDate(last7Days.getDate() - 7);
                            last30Days = new Date();
                            last30Days.setDate(last30Days.getDate() - 30);
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        createdAt: { gte: last7Days },
                                        status: { not: 'CANCELLED' }
                                    },
                                    select: { createdAt: true, total: true }
                                })];
                        case 5:
                            dailyOrders = _a.sent();
                            dailyTrendMap = new Map();
                            for (i = 6; i >= 0; i--) {
                                d = new Date();
                                d.setDate(d.getDate() - i);
                                dateKey = d.toISOString().split('T')[0];
                                dailyTrendMap.set(dateKey, { revenue: 0, orders: 0 });
                            }
                            dailyOrders.forEach(function (order) {
                                var dateKey = order.createdAt.toISOString().split('T')[0];
                                var current = dailyTrendMap.get(dateKey) || { revenue: 0, orders: 0 };
                                dailyTrendMap.set(dateKey, {
                                    revenue: current.revenue + Number(order.total),
                                    orders: current.orders + 1
                                });
                            });
                            dailyTrend = Array.from(dailyTrendMap, function (_a) {
                                var date = _a[0], data = _a[1];
                                return ({
                                    date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
                                    revenue: data.revenue,
                                    orders: data.orders
                                });
                            });
                            weeklyTrendMap = new Map();
                            for (i = 3; i >= 0; i--) {
                                weekStart = new Date();
                                weekStart.setDate(weekStart.getDate() - (i * 7));
                                weekKey = "Minggu ".concat(4 - i);
                                weeklyTrendMap.set(weekKey, { revenue: 0, orders: 0 });
                            }
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        createdAt: { gte: last30Days },
                                        status: { not: 'CANCELLED' }
                                    },
                                    select: { createdAt: true, total: true }
                                })];
                        case 6:
                            weeklyOrders = _a.sent();
                            weeklyOrders.forEach(function (order) {
                                var daysAgo = Math.floor((Date.now() - order.createdAt.getTime()) / (1000 * 60 * 60 * 24));
                                var weekIndex = Math.min(Math.floor(daysAgo / 7), 3);
                                var weekKey = "Minggu ".concat(4 - weekIndex);
                                var current = weeklyTrendMap.get(weekKey) || { revenue: 0, orders: 0 };
                                weeklyTrendMap.set(weekKey, {
                                    revenue: current.revenue + Number(order.total),
                                    orders: current.orders + 1
                                });
                            });
                            weeklyTrend = Array.from(weeklyTrendMap, function (_a) {
                                var week = _a[0], data = _a[1];
                                return ({
                                    date: week,
                                    revenue: data.revenue,
                                    orders: data.orders
                                });
                            });
                            monthlyTrendMap = new Map();
                            for (i = 11; i >= 0; i--) {
                                d = new Date();
                                d.setMonth(d.getMonth() - i);
                                monthKey = d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
                                monthlyTrendMap.set(monthKey, { revenue: 0, orders: 0 });
                            }
                            last12Months = new Date();
                            last12Months.setMonth(last12Months.getMonth() - 12);
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        createdAt: { gte: last12Months },
                                        status: { not: 'CANCELLED' }
                                    },
                                    select: { createdAt: true, total: true }
                                })];
                        case 7:
                            monthlyOrders = _a.sent();
                            monthlyOrders.forEach(function (order) {
                                var monthKey = order.createdAt.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
                                var current = monthlyTrendMap.get(monthKey) || { revenue: 0, orders: 0 };
                                monthlyTrendMap.set(monthKey, {
                                    revenue: current.revenue + Number(order.total),
                                    orders: current.orders + 1
                                });
                            });
                            monthlyTrend = Array.from(monthlyTrendMap, function (_a) {
                                var month = _a[0], data = _a[1];
                                return ({
                                    date: month,
                                    revenue: data.revenue,
                                    orders: data.orders
                                });
                            });
                            return [2 /*return*/, {
                                    totalRevenue: orderMetrics._sum.total || 0,
                                    totalOrders: orderMetrics._count.id,
                                    statusBreakdown: statusBreakdown,
                                    topSellingItems: topSelling,
                                    lowStockAlerts: lowStockAlerts,
                                    salesTrend: {
                                        daily: dailyTrend,
                                        weekly: weeklyTrend,
                                        monthly: monthlyTrend
                                    }
                                }];
                    }
                });
            });
        };
        // =================================================================
        // === FUNGSI BARU: GET SELLER DASHBOARD STATS ===
        // =================================================================
        DashboardService_1.prototype.getSellerDashboardStats = function (sellerId) {
            return __awaiter(this, void 0, void 0, function () {
                var store, orderItemsStats, orderItems, totalRevenue, uniqueOrderIds, totalOrders, statusBreakdown, topSelling, lowStockAlerts, last7Days, last30Days, last12Months, dailyOrders, dailyTrendMap, i, d, dateKey, dailyTrend, weeklyTrendMap, i, weeklyOrders, weeklyTrend, monthlyTrendMap, i, d, monthKey, monthlyOrders, monthlyTrend;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.storesService.findStoreIdBySeller(sellerId)];
                        case 1:
                            store = _a.sent();
                            return [4 /*yield*/, this.prisma.orderItem.aggregate({
                                    where: {
                                        product: {
                                            storeId: store.id
                                        },
                                        order: {
                                            status: { not: 'CANCELLED' }
                                        }
                                    },
                                    _sum: {
                                        quantity: true
                                    },
                                    _count: {
                                        id: true
                                    }
                                })];
                        case 2:
                            orderItemsStats = _a.sent();
                            return [4 /*yield*/, this.prisma.orderItem.findMany({
                                    where: {
                                        product: {
                                            storeId: store.id
                                        },
                                        order: {
                                            status: { not: 'CANCELLED' }
                                        }
                                    },
                                    include: {
                                        order: true
                                    }
                                })];
                        case 3:
                            orderItems = _a.sent();
                            totalRevenue = 0;
                            orderItems.forEach(function (item) {
                                totalRevenue += Number(item.price) * item.quantity;
                            });
                            uniqueOrderIds = new Set(orderItems.map(function (item) { return item.orderId; }));
                            totalOrders = uniqueOrderIds.size;
                            return [4 /*yield*/, this.prisma.order.groupBy({
                                    by: ['status'],
                                    _count: { id: true },
                                    where: {
                                        items: {
                                            some: {
                                                product: {
                                                    storeId: store.id
                                                }
                                            }
                                        }
                                    }
                                })];
                        case 4:
                            statusBreakdown = _a.sent();
                            return [4 /*yield*/, this.prisma.orderItem.groupBy({
                                    by: ['productId'],
                                    _sum: { quantity: true },
                                    where: {
                                        product: {
                                            storeId: store.id
                                        },
                                        order: {
                                            status: { not: 'CANCELLED' }
                                        }
                                    },
                                    orderBy: { _sum: { quantity: 'desc' } },
                                    take: 5,
                                })];
                        case 5:
                            topSelling = _a.sent();
                            return [4 /*yield*/, this.prisma.product.findMany({
                                    where: {
                                        storeId: store.id,
                                        stock: { lt: 10 }
                                    },
                                    select: { id: true, name: true, stock: true },
                                })];
                        case 6:
                            lowStockAlerts = _a.sent();
                            last7Days = new Date();
                            last7Days.setDate(last7Days.getDate() - 7);
                            last30Days = new Date();
                            last30Days.setDate(last30Days.getDate() - 30);
                            last12Months = new Date();
                            last12Months.setMonth(last12Months.getMonth() - 12);
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        createdAt: { gte: last7Days },
                                        status: { not: 'CANCELLED' },
                                        items: { some: { product: { storeId: store.id } } }
                                    },
                                    include: {
                                        items: { where: { product: { storeId: store.id } } }
                                    }
                                })];
                        case 7:
                            dailyOrders = _a.sent();
                            dailyTrendMap = new Map();
                            for (i = 6; i >= 0; i--) {
                                d = new Date();
                                d.setDate(d.getDate() - i);
                                dateKey = d.toISOString().split('T')[0];
                                dailyTrendMap.set(dateKey, { revenue: 0, orders: 0 });
                            }
                            dailyOrders.forEach(function (order) {
                                var dateKey = order.createdAt.toISOString().split('T')[0];
                                var current = dailyTrendMap.get(dateKey) || { revenue: 0, orders: 0 };
                                var orderTotal = 0;
                                order.items.forEach(function (item) {
                                    orderTotal += Number(item.price) * item.quantity;
                                });
                                dailyTrendMap.set(dateKey, {
                                    revenue: current.revenue + orderTotal,
                                    orders: current.orders + 1
                                });
                            });
                            dailyTrend = Array.from(dailyTrendMap, function (_a) {
                                var date = _a[0], data = _a[1];
                                return ({
                                    date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
                                    revenue: data.revenue,
                                    orders: data.orders
                                });
                            });
                            weeklyTrendMap = new Map();
                            for (i = 3; i >= 0; i--) {
                                weeklyTrendMap.set("Minggu ".concat(4 - i), { revenue: 0, orders: 0 });
                            }
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        createdAt: { gte: last30Days },
                                        status: { not: 'CANCELLED' },
                                        items: { some: { product: { storeId: store.id } } }
                                    },
                                    include: {
                                        items: { where: { product: { storeId: store.id } } }
                                    }
                                })];
                        case 8:
                            weeklyOrders = _a.sent();
                            weeklyOrders.forEach(function (order) {
                                var daysAgo = Math.floor((Date.now() - order.createdAt.getTime()) / (1000 * 60 * 60 * 24));
                                var weekIndex = Math.min(Math.floor(daysAgo / 7), 3);
                                var weekKey = "Minggu ".concat(4 - weekIndex);
                                var current = weeklyTrendMap.get(weekKey) || { revenue: 0, orders: 0 };
                                var orderTotal = 0;
                                order.items.forEach(function (item) {
                                    orderTotal += Number(item.price) * item.quantity;
                                });
                                weeklyTrendMap.set(weekKey, {
                                    revenue: current.revenue + orderTotal,
                                    orders: current.orders + 1
                                });
                            });
                            weeklyTrend = Array.from(weeklyTrendMap, function (_a) {
                                var week = _a[0], data = _a[1];
                                return ({
                                    date: week,
                                    revenue: data.revenue,
                                    orders: data.orders
                                });
                            });
                            monthlyTrendMap = new Map();
                            for (i = 11; i >= 0; i--) {
                                d = new Date();
                                d.setMonth(d.getMonth() - i);
                                monthKey = d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
                                monthlyTrendMap.set(monthKey, { revenue: 0, orders: 0 });
                            }
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        createdAt: { gte: last12Months },
                                        status: { not: 'CANCELLED' },
                                        items: { some: { product: { storeId: store.id } } }
                                    },
                                    include: {
                                        items: { where: { product: { storeId: store.id } } }
                                    }
                                })];
                        case 9:
                            monthlyOrders = _a.sent();
                            monthlyOrders.forEach(function (order) {
                                var monthKey = order.createdAt.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
                                var current = monthlyTrendMap.get(monthKey) || { revenue: 0, orders: 0 };
                                var orderTotal = 0;
                                order.items.forEach(function (item) {
                                    orderTotal += Number(item.price) * item.quantity;
                                });
                                monthlyTrendMap.set(monthKey, {
                                    revenue: current.revenue + orderTotal,
                                    orders: current.orders + 1
                                });
                            });
                            monthlyTrend = Array.from(monthlyTrendMap, function (_a) {
                                var month = _a[0], data = _a[1];
                                return ({
                                    date: month,
                                    revenue: data.revenue,
                                    orders: data.orders
                                });
                            });
                            return [2 /*return*/, {
                                    totalRevenue: totalRevenue,
                                    totalOrders: totalOrders,
                                    totalItems: orderItemsStats._sum.quantity || 0,
                                    statusBreakdown: statusBreakdown,
                                    topSellingItems: topSelling,
                                    lowStockAlerts: lowStockAlerts,
                                    salesTrend: {
                                        daily: dailyTrend,
                                        weekly: weeklyTrend,
                                        monthly: monthlyTrend
                                    }
                                }];
                    }
                });
            });
        };
        return DashboardService_1;
    }());
    __setFunctionName(_classThis, "DashboardService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DashboardService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DashboardService = _classThis;
}();
exports.DashboardService = DashboardService;
