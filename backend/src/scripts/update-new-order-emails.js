"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function updateNewOrderEmailSubjects() {
    return __awaiter(this, void 0, void 0, function () {
        var newOrderEmails, _loop_1, _i, newOrderEmails_1, email;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    console.log('Starting to update NEW_ORDER email subjects...');
                    return [4 /*yield*/, prisma.emailNotification.findMany({
                            where: {
                                type: 'NEW_ORDER',
                            },
                        })];
                case 1:
                    newOrderEmails = _b.sent();
                    console.log("Found ".concat(newOrderEmails.length, " NEW_ORDER emails to update"));
                    _loop_1 = function (email) {
                        var order, sellerEmail, sellerItems, products, productsList, storeName, productNames, newSubject, newContent;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    if (!email.orderId) {
                                        console.log("Skipping email ".concat(email.id, " - no orderId"));
                                        return [2 /*return*/, "continue"];
                                    }
                                    return [4 /*yield*/, prisma.order.findUnique({
                                            where: { id: email.orderId },
                                            include: {
                                                items: {
                                                    include: {
                                                        product: {
                                                            include: {
                                                                store: true,
                                                            },
                                                        },
                                                    },
                                                },
                                                user: true,
                                            },
                                        })];
                                case 1:
                                    order = _c.sent();
                                    if (!order) {
                                        console.log("Skipping email ".concat(email.id, " - order not found"));
                                        return [2 /*return*/, "continue"];
                                    }
                                    return [4 /*yield*/, prisma.user.findUnique({
                                            where: { id: email.userId },
                                            include: {
                                                store: {
                                                    select: { id: true }
                                                }
                                            }
                                        })];
                                case 2:
                                    sellerEmail = _c.sent();
                                    if (!sellerEmail || !sellerEmail.store) {
                                        console.log("Skipping email ".concat(email.id, " - seller not found"));
                                        return [2 /*return*/, "continue"];
                                    }
                                    sellerItems = order.items.filter(function (item) { var _a; return item.product.storeId === ((_a = sellerEmail.store) === null || _a === void 0 ? void 0 : _a.id); });
                                    if (sellerItems.length === 0) {
                                        console.log("Skipping email ".concat(email.id, " - no items for this seller"));
                                        return [2 /*return*/, "continue"];
                                    }
                                    products = sellerItems.map(function (item) {
                                        var _a;
                                        return ({
                                            name: item.product.name,
                                            quantity: item.quantity,
                                            storeName: ((_a = item.product.store) === null || _a === void 0 ? void 0 : _a.name) || 'Toko'
                                        });
                                    });
                                    productsList = products
                                        .map(function (p) { return "\n        <li style=\"margin: 8px 0; padding: 10px; background: #f8f9fa; border-radius: 4px;\">\n          <strong>".concat(p.name, "</strong><br/>\n          <span style=\"color: #666; font-size: 0.9em;\">Jumlah: ").concat(p.quantity, "x</span>\n        </li>\n      "); })
                                        .join('');
                                    storeName = ((_a = products[0]) === null || _a === void 0 ? void 0 : _a.storeName) || 'Toko Anda';
                                    productNames = products.map(function (p) { return p.name; }).join(', ');
                                    if (productNames.length > 50) {
                                        productNames = products[0].name + (products.length > 1 ? " dan ".concat(products.length - 1, " lainnya") : '');
                                    }
                                    newSubject = "Pesanan Baru: ".concat(productNames, " (Order #").concat(email.orderId, ")");
                                    newContent = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h3 style=\"color: #28a745;\">Selamat! Produk Anda terjual.</h3>\n        <p>Order ID: <b>#".concat(email.orderId, "</b></p>\n        <p>Toko: <b>").concat(storeName, "</b></p>\n        \n        <div style=\"background: #fff3cd; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #ffc107;\">\n          <h4 style=\"margin: 0 0 10px 0;\">Produk yang Dipesan:</h4>\n          <ul style=\"list-style: none; margin: 0; padding: 0;\">\n            ").concat(productsList, "\n          </ul>\n        </div>\n        \n        <p style=\"color: #666;\">Segera proses pesanan ini di Dashboard Seller.</p>\n      </div>\n    ");
                                    return [4 /*yield*/, prisma.emailNotification.update({
                                            where: { id: email.id },
                                            data: {
                                                subject: newSubject,
                                                content: newContent,
                                            },
                                        })];
                                case 3:
                                    _c.sent();
                                    console.log("Updated NEW_ORDER email ".concat(email.id, ": ").concat(newSubject));
                                    return [2 /*return*/];
                            }
                        });
                    };
                    _i = 0, newOrderEmails_1 = newOrderEmails;
                    _b.label = 2;
                case 2:
                    if (!(_i < newOrderEmails_1.length)) return [3 /*break*/, 5];
                    email = newOrderEmails_1[_i];
                    return [5 /*yield**/, _loop_1(email)];
                case 3:
                    _b.sent();
                    _b.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    console.log('Finished updating NEW_ORDER email subjects!');
                    return [2 /*return*/];
            }
        });
    });
}
updateNewOrderEmailSubjects()
    .catch(function (error) {
    console.error('Error updating NEW_ORDER emails:', error);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
