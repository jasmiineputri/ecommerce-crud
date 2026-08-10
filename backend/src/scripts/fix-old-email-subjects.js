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
function fixOldEmailSubjects() {
    return __awaiter(this, void 0, void 0, function () {
        var oldConfirmations, _i, oldConfirmations_1, email, orderItem, productName, storeName, quantity, itemPrice, newSubject, newContent, oldStatusUpdates, _a, oldStatusUpdates_1, email, statusMatch, status_1, orderItem, productName, storeName, quantity, newSubject, newContent;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    console.log('Starting to fix old email subjects...');
                    return [4 /*yield*/, prisma.emailNotification.findMany({
                            where: {
                                type: 'ORDER_CONFIRMATION',
                                subject: {
                                    contains: 'Konfirmasi Pesanan #'
                                }
                            }
                        })];
                case 1:
                    oldConfirmations = _d.sent();
                    console.log("Found ".concat(oldConfirmations.length, " old ORDER_CONFIRMATION emails"));
                    _i = 0, oldConfirmations_1 = oldConfirmations;
                    _d.label = 2;
                case 2:
                    if (!(_i < oldConfirmations_1.length)) return [3 /*break*/, 6];
                    email = oldConfirmations_1[_i];
                    if (!email.orderId || !email.productId) {
                        console.log("Skipping email ".concat(email.id, " - missing orderId or productId"));
                        return [3 /*break*/, 5];
                    }
                    return [4 /*yield*/, prisma.orderItem.findFirst({
                            where: {
                                orderId: email.orderId,
                                productId: email.productId
                            },
                            include: {
                                product: {
                                    include: {
                                        store: true
                                    }
                                }
                            }
                        })];
                case 3:
                    orderItem = _d.sent();
                    if (!orderItem) {
                        console.log("Skipping email ".concat(email.id, " - order item not found"));
                        return [3 /*break*/, 5];
                    }
                    productName = orderItem.product.name;
                    storeName = ((_b = orderItem.product.store) === null || _b === void 0 ? void 0 : _b.name) || 'Toko';
                    quantity = orderItem.quantity;
                    itemPrice = Number(orderItem.product.price);
                    newSubject = "Pesanan Dikonfirmasi: ".concat(productName, " dari ").concat(storeName);
                    newContent = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h3 style=\"color: #28a745;\">Terima kasih telah berbelanja!</h3>\n        <p>Pesanan Anda dengan Order ID <b>#".concat(email.orderId, "</b> berhasil dibuat.</p>\n        \n        <div style=\"background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #28a745;\">\n          <h4 style=\"margin: 0 0 10px 0; color: #333;\">Detail Produk:</h4>\n          <div style=\"background: white; padding: 12px; border-radius: 4px;\">\n            <strong style=\"font-size: 1.1em;\">").concat(productName, "</strong><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Toko: ").concat(storeName, "</span><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Jumlah: ").concat(quantity, "x</span><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Harga: Rp ").concat(itemPrice.toLocaleString('id-ID'), "</span><br/>\n            <strong style=\"margin-top: 8px; display: inline-block; color: #28a745;\">Subtotal: Rp ").concat((itemPrice * quantity).toLocaleString('id-ID'), "</strong>\n          </div>\n        </div>\n        \n        <p style=\"color: #666;\">Kami akan segera memproses pesanan Anda.</p>\n      </div>\n    ");
                    return [4 /*yield*/, prisma.emailNotification.update({
                            where: { id: email.id },
                            data: {
                                subject: newSubject,
                                content: newContent
                            }
                        })];
                case 4:
                    _d.sent();
                    console.log("Updated ORDER_CONFIRMATION email ".concat(email.id, ": ").concat(newSubject));
                    _d.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 2];
                case 6: return [4 /*yield*/, prisma.emailNotification.findMany({
                        where: {
                            type: 'STATUS_UPDATE',
                            subject: {
                                contains: 'Update Status Pesanan #'
                            }
                        }
                    })];
                case 7:
                    oldStatusUpdates = _d.sent();
                    console.log("Found ".concat(oldStatusUpdates.length, " old STATUS_UPDATE emails"));
                    _a = 0, oldStatusUpdates_1 = oldStatusUpdates;
                    _d.label = 8;
                case 8:
                    if (!(_a < oldStatusUpdates_1.length)) return [3 /*break*/, 12];
                    email = oldStatusUpdates_1[_a];
                    if (!email.orderId || !email.productId) {
                        console.log("Skipping email ".concat(email.id, " - missing orderId or productId"));
                        return [3 /*break*/, 11];
                    }
                    statusMatch = email.subject.match(/: (\w+)$/);
                    status_1 = statusMatch ? statusMatch[1] : 'PROCESSING';
                    return [4 /*yield*/, prisma.orderItem.findFirst({
                            where: {
                                orderId: email.orderId,
                                productId: email.productId
                            },
                            include: {
                                product: {
                                    include: {
                                        store: true
                                    }
                                }
                            }
                        })];
                case 9:
                    orderItem = _d.sent();
                    if (!orderItem) {
                        console.log("Skipping email ".concat(email.id, " - order item not found"));
                        return [3 /*break*/, 11];
                    }
                    productName = orderItem.product.name;
                    storeName = ((_c = orderItem.product.store) === null || _c === void 0 ? void 0 : _c.name) || 'Toko';
                    quantity = orderItem.quantity;
                    newSubject = "".concat(productName, " dari ").concat(storeName, " - Status: ").concat(status_1);
                    newContent = "\n      <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">\n        <h3>Halo, ada update untuk pesanan Anda!</h3>\n        <p>Pesanan <b>#".concat(email.orderId, "</b> sekarang berstatus: \n           <strong style=\"color: blue;\">").concat(status_1, "</strong>\n        </p>\n        \n        <div style=\"background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #007bff;\">\n          <h4 style=\"margin: 0 0 10px 0; color: #333;\">Detail Produk:</h4>\n          <div style=\"background: white; padding: 12px; border-radius: 4px; margin: 8px 0;\">\n            <strong style=\"font-size: 1.1em;\">").concat(productName, "</strong><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Toko: ").concat(storeName, "</span><br/>\n            <span style=\"color: #666; font-size: 0.9em;\">Jumlah: ").concat(quantity, "x</span><br/>\n            <span style=\"display: inline-block; margin-top: 8px; padding: 6px 12px; background: #007bff; color: white; border-radius: 4px; font-size: 0.9em; font-weight: bold;\">\n              Status: ").concat(status_1, "\n            </span>\n          </div>\n        </div>\n        \n        <p style=\"color: #666; margin-top: 20px;\">\n          Silakan cek dashboard untuk informasi lebih lanjut.\n        </p>\n      </div>\n    ");
                    return [4 /*yield*/, prisma.emailNotification.update({
                            where: { id: email.id },
                            data: {
                                subject: newSubject,
                                content: newContent
                            }
                        })];
                case 10:
                    _d.sent();
                    console.log("Updated STATUS_UPDATE email ".concat(email.id, ": ").concat(newSubject));
                    _d.label = 11;
                case 11:
                    _a++;
                    return [3 /*break*/, 8];
                case 12:
                    console.log('Finished fixing old email subjects!');
                    return [2 /*return*/];
            }
        });
    });
}
fixOldEmailSubjects()
    .catch(function (error) {
    console.error('Error fixing email subjects:', error);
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
