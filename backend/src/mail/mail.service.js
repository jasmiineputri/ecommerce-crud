"use strict";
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
exports.MailService = void 0;
var common_1 = require("@nestjs/common");
// Service untuk mengirim email dan menyimpan notifikasi ke database
var MailService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var MailService = _classThis = /** @class */ (function () {
        function MailService_1(mailerService, // Service untuk kirim email
        prisma) {
            this.mailerService = mailerService;
            this.prisma = prisma;
        }
        // Fungsi 1: Kirim email konfirmasi pesanan ke customer
        // Email berisi detail produk, jumlah, harga, ongkir, dan total
        MailService_1.prototype.sendOrderConfirmation = function (userEmail, orderId, productId, productName, quantity, storeName, itemPrice, courier, shippingCost) {
            return __awaiter(this, void 0, void 0, function () {
                var subject, shippingInfo, totalPrice, content, user, error_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            subject = "Pesanan Dikonfirmasi: ".concat(productName, " dari ").concat(storeName);
                            shippingInfo = courier && shippingCost ? "\n      <div style=\"margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;\">\n        <span style=\"color: #666; font-size: 0.9em;\">\uD83D\uDE9A Kurir: ".concat(courier, "</span><br/>\n        <span style=\"color: #666; font-size: 0.9em;\">\uD83D\uDCB0 Ongkir: Rp ").concat(shippingCost.toLocaleString('id-ID'), "</span>\n      </div>\n    ") : '';
                            totalPrice = itemPrice * quantity + (shippingCost || 0);
                            content = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h3 style=\"color: #28a745;\">Terima kasih telah berbelanja!</h3>\n        <p>Pesanan Anda dengan Order ID <b>#".concat(orderId, "</b> berhasil dibuat.</p>\n        \n        <div style=\"background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #28a745;\">\n          <h4 style=\"margin: 0 0 10px 0; color: #333;\">Detail Produk:</h4>\n          <div style=\"background: white; padding: 12px; border-radius: 4px;\">\n            <strong style=\"font-size: 1.1em;\">").concat(productName, "</strong><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Toko: ").concat(storeName, "</span><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Jumlah: ").concat(quantity, "x @ Rp ").concat(itemPrice.toLocaleString('id-ID'), "</span><br/>\n            ").concat(shippingInfo, "\n            <strong style=\"margin-top: 8px; display: inline-block; color: #28a745; font-size: 1.1em;\">Total: Rp ").concat(totalPrice.toLocaleString('id-ID'), "</strong>\n          </div>\n        </div>\n        \n        <p style=\"color: #666;\">Kami akan segera memproses pesanan Anda.</p>\n      </div>\n    ");
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 6, , 7]);
                            console.log("Sending order confirmation to ".concat(userEmail, " for order #").concat(orderId, " - ").concat(productName));
                            // Send email
                            return [4 /*yield*/, this.mailerService.sendMail({
                                    to: userEmail,
                                    subject: subject,
                                    html: content,
                                })];
                        case 2:
                            // Send email
                            _a.sent();
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: userEmail } })];
                        case 3:
                            user = _a.sent();
                            if (!user) return [3 /*break*/, 5];
                            return [4 /*yield*/, this.prisma.emailNotification.create({
                                    data: {
                                        userId: user.id,
                                        type: 'ORDER_CONFIRMATION',
                                        subject: subject,
                                        content: content,
                                        orderId: orderId,
                                        productId: productId,
                                    }
                                })];
                        case 4:
                            _a.sent();
                            _a.label = 5;
                        case 5:
                            console.log("Order confirmation email sent to ".concat(userEmail));
                            return [3 /*break*/, 7];
                        case 6:
                            error_1 = _a.sent();
                            console.error("Failed to send order confirmation to ".concat(userEmail, ":"), error_1);
                            return [3 /*break*/, 7];
                        case 7: return [2 /*return*/];
                    }
                });
            });
        };
        // 2. Update Status (Ke Customer)
        MailService_1.prototype.sendStatusUpdate = function (userEmail, orderId, status, productId, productName, quantity, storeName) {
            return __awaiter(this, void 0, void 0, function () {
                var subject, content, user, error_2;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            subject = "".concat(productName, " dari ").concat(storeName, " - Status: ").concat(status);
                            content = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h3>Halo, ada update untuk pesanan Anda!</h3>\n        <p>Pesanan <b>#".concat(orderId, "</b> sekarang berstatus: \n           <strong style=\"color: blue;\">").concat(status, "</strong>\n        </p>\n        \n        <div style=\"background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #007bff;\">\n          <h4 style=\"margin: 0 0 10px 0; color: #333;\">Detail Produk:</h4>\n          <div style=\"background: white; padding: 12px; border-radius: 4px; margin: 8px 0;\">\n            <strong style=\"font-size: 1.1em;\">").concat(productName, "</strong><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Toko: ").concat(storeName, "</span><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Jumlah: ").concat(quantity, "x</span><br/>\n            <span style=\"display: inline-block; margin-top: 8px; padding: 6px 12px; background: #007bff; color: white; border-radius: 4px; font-size: 0.9em; font-weight: bold;\">\n              Status: ").concat(status, "\n            </span>\n          </div>\n        </div>\n        \n        <p style=\"color: #666; margin-top: 20px;\">\n          Silakan cek dashboard untuk informasi lebih lanjut.\n        </p>\n      </div>\n    ");
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 6, , 7]);
                            console.log("Sending status update to ".concat(userEmail, " for order #").concat(orderId, " - ").concat(productName, " - ").concat(status));
                            // Send email
                            return [4 /*yield*/, this.mailerService.sendMail({
                                    to: userEmail,
                                    subject: subject,
                                    html: content,
                                })];
                        case 2:
                            // Send email
                            _a.sent();
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: userEmail } })];
                        case 3:
                            user = _a.sent();
                            if (!user) return [3 /*break*/, 5];
                            return [4 /*yield*/, this.prisma.emailNotification.create({
                                    data: {
                                        userId: user.id,
                                        type: 'STATUS_UPDATE',
                                        subject: subject,
                                        content: content,
                                        orderId: orderId,
                                        productId: productId,
                                    }
                                })];
                        case 4:
                            _a.sent();
                            _a.label = 5;
                        case 5:
                            console.log("Status update email sent to ".concat(userEmail));
                            return [3 /*break*/, 7];
                        case 6:
                            error_2 = _a.sent();
                            console.error("Failed to send status update to ".concat(userEmail, ":"), error_2);
                            return [3 /*break*/, 7];
                        case 7: return [2 /*return*/];
                    }
                });
            });
        };
        // 3. Alert Pesanan Baru (Ke Seller)
        MailService_1.prototype.sendNewOrderAlert = function (sellerEmail, orderId, products) {
            return __awaiter(this, void 0, void 0, function () {
                var productsList, storeName, productNames, subject, content, user, error_3;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            productsList = products
                                .map(function (p) { return "\n        <li style=\"margin: 8px 0; padding: 10px; background: #f8f9fa; border-radius: 4px;\">\n          <strong>".concat(p.name, "</strong><br/>\n          <span style=\"color: #666; font-size: 0.9em;\">Jumlah: ").concat(p.quantity, "x</span>\n        </li>\n      "); })
                                .join('');
                            storeName = ((_a = products[0]) === null || _a === void 0 ? void 0 : _a.storeName) || 'Toko Anda';
                            productNames = products.map(function (p) { return p.name; }).join(', ');
                            if (productNames.length > 50) {
                                productNames = products[0].name + (products.length > 1 ? " dan ".concat(products.length - 1, " lainnya") : '');
                            }
                            subject = "Pesanan Baru: ".concat(productNames, " (Order #").concat(orderId, ")");
                            content = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h3 style=\"color: #28a745;\">Selamat! Produk Anda terjual.</h3>\n        <p>Order ID: <b>#".concat(orderId, "</b></p>\n        <p>Toko: <b>").concat(storeName, "</b></p>\n        \n        <div style=\"background: #fff3cd; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #ffc107;\">\n          <h4 style=\"margin: 0 0 10px 0;\">Produk yang Dipesan:</h4>\n          <ul style=\"list-style: none; margin: 0; padding: 0;\">\n            ").concat(productsList, "\n          </ul>\n        </div>\n        \n        <p style=\"color: #666;\">Segera proses pesanan ini di Dashboard Seller.</p>\n      </div>\n    ");
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, 6, , 7]);
                            console.log("Sending new order alert to seller ".concat(sellerEmail, " for order #").concat(orderId));
                            // Send email
                            return [4 /*yield*/, this.mailerService.sendMail({
                                    to: sellerEmail,
                                    subject: subject,
                                    html: content,
                                })];
                        case 2:
                            // Send email
                            _b.sent();
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: sellerEmail } })];
                        case 3:
                            user = _b.sent();
                            if (!user) return [3 /*break*/, 5];
                            return [4 /*yield*/, this.prisma.emailNotification.create({
                                    data: {
                                        userId: user.id,
                                        type: 'NEW_ORDER',
                                        subject: subject,
                                        content: content,
                                        orderId: orderId,
                                    }
                                })];
                        case 4:
                            _b.sent();
                            _b.label = 5;
                        case 5:
                            console.log("New order alert sent to seller ".concat(sellerEmail));
                            return [3 /*break*/, 7];
                        case 6:
                            error_3 = _b.sent();
                            console.error("Failed to send new order alert to ".concat(sellerEmail, ":"), error_3);
                            return [3 /*break*/, 7];
                        case 7: return [2 /*return*/];
                    }
                });
            });
        };
        // 4. Alert Stok Menipis (Ke Seller) - FITUR BARU
        MailService_1.prototype.sendLowStockAlert = function (sellerEmail, productName, remainingStock) {
            return __awaiter(this, void 0, void 0, function () {
                var subject, content, user, error_4;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            subject = "PERINGATAN: Stok ".concat(productName, " Menipis!");
                            content = "\n      <div style=\"border: 2px solid red; padding: 15px;\">\n        <h2 style=\"color: red; margin: 0;\">Stok Kritis</h2>\n        <p>Produk <b>".concat(productName, "</b> tersisa <b>").concat(remainingStock, " unit</b>.</p>\n        <p>Harap segera lakukan restock melalui Dashboard.</p>\n      </div>\n    ");
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 6, , 7]);
                            console.log("Sending low stock alert to ".concat(sellerEmail, " for ").concat(productName, " (").concat(remainingStock, " left)"));
                            // Send email
                            return [4 /*yield*/, this.mailerService.sendMail({
                                    to: sellerEmail,
                                    subject: subject,
                                    html: content,
                                })];
                        case 2:
                            // Send email
                            _a.sent();
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: sellerEmail } })];
                        case 3:
                            user = _a.sent();
                            if (!user) return [3 /*break*/, 5];
                            return [4 /*yield*/, this.prisma.emailNotification.create({
                                    data: {
                                        userId: user.id,
                                        type: 'LOW_STOCK',
                                        subject: subject,
                                        content: content,
                                    }
                                })];
                        case 4:
                            _a.sent();
                            _a.label = 5;
                        case 5:
                            console.log("Low stock alert sent to ".concat(sellerEmail));
                            return [3 /*break*/, 7];
                        case 6:
                            error_4 = _a.sent();
                            console.error("Failed to send low stock alert to ".concat(sellerEmail, ":"), error_4);
                            return [3 /*break*/, 7];
                        case 7: return [2 /*return*/];
                    }
                });
            });
        };
        // 5. Weekly Sales Summary (Ke Seller)
        MailService_1.prototype.sendWeeklySalesSummary = function (sellerEmail, storeName, weeklyStats) {
            return __awaiter(this, void 0, void 0, function () {
                var topProductsList, subject, content, user, error_5;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            topProductsList = weeklyStats.topProducts
                                .map(function (p, index) { return "<li>".concat(index + 1, ". ").concat(p.name, " - ").concat(p.quantity, " unit</li>"); })
                                .join('');
                            subject = "Laporan Penjualan Mingguan - ".concat(storeName);
                            content = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h2 style=\"color: #007bff;\">Laporan Penjualan Mingguan</h2>\n        <p>Halo, berikut adalah ringkasan penjualan toko <b>".concat(storeName, "</b> minggu ini:</p>\n        \n        <div style=\"background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0;\">\n          <h3 style=\"margin-top: 0;\">Statistik Utama</h3>\n          <ul style=\"list-style: none; padding: 0;\">\n            <li><b>Total Pendapatan:</b> Rp ").concat(weeklyStats.totalRevenue.toLocaleString('id-ID'), "</li>\n            <li><b>Total Pesanan:</b> ").concat(weeklyStats.totalOrders, "</li>\n            <li><b>Total Produk Terjual:</b> ").concat(weeklyStats.totalItems, " unit</li>\n          </ul>\n        </div>\n\n        <div style=\"background: #fff3cd; padding: 20px; border-radius: 10px; border-left: 4px solid #ffc107;\">\n          <h3 style=\"margin-top: 0;\">Top 5 Produk Terlaris</h3>\n          <ol style=\"padding-left: 20px;\">\n            ").concat(topProductsList || '<li>Belum ada data</li>', "\n          </ol>\n        </div>\n\n        <p style=\"color: #666; margin-top: 20px;\">\n          Terus tingkatkan performa toko Anda! Login ke dashboard untuk detail lebih lanjut.\n        </p>\n      </div>\n    ");
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 6, , 7]);
                            console.log("Sending weekly sales summary to ".concat(sellerEmail));
                            // Send email
                            return [4 /*yield*/, this.mailerService.sendMail({
                                    to: sellerEmail,
                                    subject: subject,
                                    html: content,
                                })];
                        case 2:
                            // Send email
                            _a.sent();
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: sellerEmail } })];
                        case 3:
                            user = _a.sent();
                            if (!user) return [3 /*break*/, 5];
                            return [4 /*yield*/, this.prisma.emailNotification.create({
                                    data: {
                                        userId: user.id,
                                        type: 'WEEKLY_REPORT',
                                        subject: subject,
                                        content: content,
                                    }
                                })];
                        case 4:
                            _a.sent();
                            _a.label = 5;
                        case 5:
                            console.log("Weekly sales summary sent to ".concat(sellerEmail));
                            return [3 /*break*/, 7];
                        case 6:
                            error_5 = _a.sent();
                            console.error("Failed to send weekly sales summary to ".concat(sellerEmail, ":"), error_5);
                            return [3 /*break*/, 7];
                        case 7: return [2 /*return*/];
                    }
                });
            });
        };
        return MailService_1;
    }());
    __setFunctionName(_classThis, "MailService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        MailService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return MailService = _classThis;
}();
exports.MailService = MailService;
